/**
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                                                                           ║
 * ║   DeFindex Integration Demo - Frontend React                              ║
 * ║                                                                           ║
 * ║   Este archivo demuestra cómo integrar DeFindex en una aplicación React   ║
 * ║   usando la API REST con fetch nativo y Stellar Wallets Kit.              ║
 * ║                                                                           ║
 * ║   Estructura:                                                             ║
 * ║   - Sección 1: Configuración                                              ║
 * ║   - Sección 2: Tipos de datos                                             ║
 * ║   - Sección 3: Funciones helper                                           ║
 * ║   - Sección 4: Cliente API                                                ║
 * ║   - Sección 5: Wallet Connection                                          ║
 * ║   - Sección 6: Métodos de interacción                                     ║
 * ║   - Sección 7: Componente principal                                       ║
 * ║                                                                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 */

import { useState, useEffect, useCallback } from 'react';
import {
  StellarWalletsKit,
  WalletNetwork,
  allowAllModules,
  FREIGHTER_ID,
} from '@creit.tech/stellar-wallets-kit';

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 1: CONFIGURACIÓN
 *
 * Variables de entorno y constantes necesarias para conectar con la API.
 * ═══════════════════════════════════════════════════════════════════════════ */

const CONFIG = {
  // URL base de la API de DeFindex
  apiUrl: import.meta.env.VITE_API_URL || 'https://api.defindex.io',

  // API Key para autenticación (REQUERIDA en todos los endpoints)
  // NOTA: En producción, esta key debería estar en un backend
  apiKey: import.meta.env.VITE_API_KEY || '',

  // Red: 'testnet' o 'mainnet'
  network: import.meta.env.VITE_NETWORK || 'testnet',

  // Dirección del vault con el que interactuar
  vaultAddress: import.meta.env.VITE_VAULT_ADDRESS || '',
};

// Factor de conversión: 1 token = 10,000,000 stroops (7 decimales)
const STROOPS_PER_TOKEN = 10_000_000;

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 2: TIPOS DE DATOS
 *
 * Interfaces TypeScript que definen la estructura de las respuestas de la API.
 * IMPORTANTE: Estos tipos reflejan la estructura REAL de la API, no la documentación.
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Información completa del vault */
interface VaultInfo {
  name: string;
  symbol: string;
  apy: number;
  assets: Array<{
    address: string;
    name: string;
    symbol: string;
    strategies: Array<{
      address: string;
      name: string;
      paused: boolean;
    }>;
  }>;
  // IMPORTANTE: totalManagedFunds es un ARRAY, un elemento por asset
  totalManagedFunds: Array<{
    asset: string;
    idle_amount: string;
    invested_amount: string;
    total_amount: string;
  }>;
  feesBps: {
    vaultFee: number;
    defindexFee: number;
  };
}

/** Balance del usuario en el vault */
interface UserBalance {
  dfTokens: string;            // IMPORTANTE: Es "dfTokens", NO "shares"
  underlyingBalance: string[]; // IMPORTANTE: Es un ARRAY, no un valor único
}

/** Respuesta al generar XDR de transacción */
interface TransactionResponse {
  xdr?: string;
  unsignedTransaction?: string;
}

/** Respuesta al enviar transacción */
interface SendResponse {
  hash?: string;      // Formato alternativo
  txHash?: string;    // Formato usado por la API
  status?: string;
  error?: string;
}

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 3: FUNCIONES HELPER
 *
 * Utilidades para conversión de montos, formateo y validaciones.
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Convierte stroops a tokens (divide por 10^7) */
function toTokens(stroops: string | number): number {
  return Number(stroops) / STROOPS_PER_TOKEN;
}

/** Convierte tokens a stroops (multiplica por 10^7) */
function toStroops(tokens: number): number {
  return Math.floor(tokens * STROOPS_PER_TOKEN);
}

/** Formatea un número con separador de miles */
function formatNumber(num: number, decimals = 4): string {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

/** Convierte basis points a porcentaje */
function bpsToPercent(bps: number): number {
  return bps / 100;
}

/** Acorta una dirección Stellar para mostrar */
function shortAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 4: CLIENTE API
 *
 * Funciones para realizar peticiones HTTP a la API de DeFindex.
 * IMPORTANTE: Todos los endpoints requieren autenticación con Bearer token.
 * ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Realiza una petición GET a la API
 * @param endpoint - Ruta del endpoint (ej: '/vault/CXXX...')
 */
async function apiGet<T>(endpoint: string): Promise<T> {
  const url = `${CONFIG.apiUrl}${endpoint}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      // IMPORTANTE: La API requiere autenticación en TODOS los endpoints
      'Authorization': `Bearer ${CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();

  // Verificar si hay error en la respuesta
  if (!response.ok || data.error || data.statusCode) {
    throw new Error(data.error || data.message || `HTTP ${response.status}`);
  }

  return data as T;
}

/**
 * Realiza una petición POST a la API
 * @param endpoint - Ruta del endpoint
 * @param body - Cuerpo de la petición
 */
async function apiPost<T>(endpoint: string, body: object): Promise<T> {
  const url = `${CONFIG.apiUrl}${endpoint}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok || data.error || data.statusCode) {
    throw new Error(data.error || data.message || `HTTP ${response.status}`);
  }

  return data as T;
}

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 5: WALLET CONNECTION
 *
 * Configuración de Stellar Wallets Kit para conectar wallets (Freighter, etc.)
 * ═══════════════════════════════════════════════════════════════════════════ */

// Inicializar Stellar Wallets Kit
const kit = new StellarWalletsKit({
  network: CONFIG.network === 'mainnet' ? WalletNetwork.PUBLIC : WalletNetwork.TESTNET,
  selectedWalletId: FREIGHTER_ID,
  modules: allowAllModules(),
});

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 6: MÉTODOS DE INTERACCIÓN CON DEFINDEX
 *
 * Funciones que encapsulan las operaciones principales del vault:
 * - getVaultInfo: Obtener información del vault
 * - getUserBalance: Obtener balance del usuario
 * - deposit: Depositar tokens (genera XDR, firma, envía)
 * - withdraw: Retirar tokens (genera XDR, firma, envía)
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Obtiene la información completa del vault */
async function getVaultInfo(): Promise<VaultInfo> {
  const endpoint = `/vault/${CONFIG.vaultAddress}?network=${CONFIG.network}`;
  return apiGet<VaultInfo>(endpoint);
}

/** Obtiene el balance del usuario en el vault */
async function getUserBalance(userAddress: string): Promise<UserBalance> {
  const endpoint = `/vault/${CONFIG.vaultAddress}/balance?from=${userAddress}&network=${CONFIG.network}`;
  return apiGet<UserBalance>(endpoint);
}

/**
 * Genera el XDR para una transacción de depósito
 *
 * IMPORTANTE: "amounts" es un ARRAY porque un vault puede contener múltiples tokens.
 * El orden de los montos debe coincidir con el orden de assets en el vault.
 * Ejemplo vault con 2 tokens: amounts: [monto_token1, monto_token2]
 */
async function generateDepositXdr(
  amount: number,
  caller: string,
  invest = false,
  slippageBps = 100
): Promise<string> {
  const endpoint = `/vault/${CONFIG.vaultAddress}/deposit?network=${CONFIG.network}`;

  const body = {
    amounts: [toStroops(amount)],  // Array: un monto por cada asset del vault
    caller,
    invest,
    slippageBps,
  };

  const response = await apiPost<TransactionResponse>(endpoint, body);
  return response.xdr || response.unsignedTransaction || '';
}

/**
 * Genera el XDR para una transacción de retiro
 *
 * IMPORTANTE: "amounts" es un ARRAY porque un vault puede contener múltiples tokens.
 * El orden de los montos debe coincidir con el orden de assets en el vault.
 */
async function generateWithdrawXdr(
  amount: number,
  caller: string,
  slippageBps = 100
): Promise<string> {
  const endpoint = `/vault/${CONFIG.vaultAddress}/withdraw?network=${CONFIG.network}`;

  const body = {
    amounts: [toStroops(amount)],  // Array: un monto por cada asset del vault
    caller,
    slippageBps,
  };

  const response = await apiPost<TransactionResponse>(endpoint, body);
  return response.xdr || response.unsignedTransaction || '';
}

/** Envía una transacción firmada a la red */
async function sendTransaction(signedXdr: string): Promise<SendResponse> {
  const endpoint = `/send?network=${CONFIG.network}`;
  return apiPost<SendResponse>(endpoint, { xdr: signedXdr });
}

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 7: COMPONENTE PRINCIPAL
 *
 * Componente React que muestra la UI y maneja el estado de la aplicación.
 * ═══════════════════════════════════════════════════════════════════════════ */

function App() {
  // ─── Estado ───
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [vaultInfo, setVaultInfo] = useState<VaultInfo | null>(null);
  const [userBalance, setUserBalance] = useState<UserBalance | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [txResult, setTxResult] = useState<string | null>(null);

  // Inputs de formularios
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [investOnDeposit, setInvestOnDeposit] = useState(false);

  // ─── Cargar información del vault ───
  const loadVaultInfo = useCallback(async () => {
    try {
      const info = await getVaultInfo();
      setVaultInfo(info);
    } catch (err) {
      console.error('Error cargando vault info:', err);
      setError((err as Error).message);
    }
  }, []);

  // ─── Cargar balance del usuario ───
  const loadUserBalance = useCallback(async (address: string) => {
    try {
      const balance = await getUserBalance(address);
      setUserBalance(balance);
    } catch (err) {
      console.error('Error cargando balance:', err);
    }
  }, []);

  // ─── Conectar wallet ───
  const connectWallet = async () => {
    try {
      setError(null);
      setLoading(true);

      // Abrir modal de selección de wallet
      await kit.openModal({
        onWalletSelected: async (option) => {
          kit.setWallet(option.id);
          const { address } = await kit.getAddress();
          setWalletAddress(address);
          // Cargar balance del usuario
          loadUserBalance(address);
        },
      });
    } catch (err) {
      console.error('Error conectando wallet:', err);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // ─── Desconectar wallet ───
  const disconnectWallet = () => {
    setWalletAddress(null);
    setUserBalance(null);
    setTxResult(null);
  };

  // ─── Depositar ───
  const handleDeposit = async () => {
    if (!walletAddress || !depositAmount) return;

    try {
      setError(null);
      setTxResult(null);
      setLoading(true);

      const amount = parseFloat(depositAmount);
      if (amount <= 0) throw new Error('Monto debe ser mayor a 0');

      // 1. Generar XDR de depósito
      const xdr = await generateDepositXdr(amount, walletAddress, investOnDeposit);

      // 2. Firmar con la wallet
      const { signedTxXdr } = await kit.signTransaction(xdr, {
        address: walletAddress,
        networkPassphrase: CONFIG.network === 'mainnet'
          ? 'Public Global Stellar Network ; September 2015'
          : 'Test SDF Network ; September 2015',
      });

      // 3. Enviar transacción firmada
      const result = await sendTransaction(signedTxXdr);
      const txHash = result.txHash || result.hash;

      if (txHash || result.status === 'SUCCESS') {
        setTxResult(`Depósito exitoso! Hash: ${txHash}`);
        // Refrescar toda la información después de la transacción
        await Promise.all([
          loadVaultInfo(),
          loadUserBalance(walletAddress),
        ]);
        setDepositAmount('');
      } else {
        throw new Error(result.error || 'Error enviando transacción');
      }
    } catch (err) {
      console.error('Error en depósito:', err);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // ─── Retirar ───
  const handleWithdraw = async () => {
    if (!walletAddress || !withdrawAmount) return;

    try {
      setError(null);
      setTxResult(null);
      setLoading(true);

      const amount = parseFloat(withdrawAmount);
      if (amount <= 0) throw new Error('Monto debe ser mayor a 0');

      // 1. Generar XDR de retiro
      const xdr = await generateWithdrawXdr(amount, walletAddress);

      // 2. Firmar con la wallet
      const { signedTxXdr } = await kit.signTransaction(xdr, {
        address: walletAddress,
        networkPassphrase: CONFIG.network === 'mainnet'
          ? 'Public Global Stellar Network ; September 2015'
          : 'Test SDF Network ; September 2015',
      });

      // 3. Enviar transacción firmada
      const result = await sendTransaction(signedTxXdr);
      const txHash = result.txHash || result.hash;

      if (txHash || result.status === 'SUCCESS') {
        setTxResult(`Retiro exitoso! Hash: ${txHash}`);
        // Refrescar toda la información después de la transacción
        await Promise.all([
          loadVaultInfo(),
          loadUserBalance(walletAddress),
        ]);
        setWithdrawAmount('');
      } else {
        throw new Error(result.error || 'Error enviando transacción');
      }
    } catch (err) {
      console.error('Error en retiro:', err);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // ─── Cargar vault info al iniciar ───
  useEffect(() => {
    if (CONFIG.vaultAddress && CONFIG.apiKey) {
      loadVaultInfo();
    }
  }, [loadVaultInfo]);

  // ─── Render ───
  return (
    <div className="app">
      {/* ═══ Header ═══ */}
      <header className="header">
        <div className="header-content">
          <h1 className="gradient-text">Your App</h1>
          <div className="wallet-section">
            {walletAddress ? (
              <div className="wallet-connected">
                <span className="wallet-address">{shortAddress(walletAddress)}</span>
                <button onClick={disconnectWallet} className="btn-secondary">
                  Desconectar
                </button>
              </div>
            ) : (
              <button onClick={connectWallet} className="btn-primary" disabled={loading}>
                {loading ? 'Conectando...' : 'Conectar Wallet'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main">
        {/* ═══ Errores y mensajes ═══ */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}
        {txResult && (
          <div className="alert alert-success">
            {txResult}
          </div>
        )}

        {/* ═══ Configuración faltante ═══ */}
        {(!CONFIG.apiKey || !CONFIG.vaultAddress) && (
          <div className="alert alert-warning">
            Configura las variables de entorno en .env:
            <ul>
              {!CONFIG.apiKey && <li>VITE_API_KEY - Tu API key de DeFindex</li>}
              {!CONFIG.vaultAddress && <li>VITE_VAULT_ADDRESS - Dirección del vault</li>}
            </ul>
          </div>
        )}

        {/* ═══ Vault Info Card ═══ */}
        <section className="card vault-card">
          <h2>Información del Vault</h2>
          {vaultInfo ? (
            <div className="vault-info">
              <div className="info-row">
                <span className="label">Nombre:</span>
                <span className="value">{vaultInfo.name}</span>
              </div>
              <div className="info-row">
                <span className="label">Símbolo:</span>
                <span className="value">{vaultInfo.symbol}</span>
              </div>
              <div className="info-row highlight">
                <span className="label">APY:</span>
                <span className="value apy">{vaultInfo.apy}%</span>
              </div>
              <div className="info-row">
                <span className="label">TVL:</span>
                <span className="value">
                  {vaultInfo.totalManagedFunds[0]
                    ? formatNumber(toTokens(vaultInfo.totalManagedFunds[0].total_amount))
                    : '0'} tokens
                </span>
              </div>
              <div className="info-row">
                <span className="label">Fees:</span>
                <span className="value">
                  Vault: {bpsToPercent(vaultInfo.feesBps?.vaultFee || 0)}% |
                  DeFindex: {bpsToPercent(vaultInfo.feesBps?.defindexFee || 0)}%
                </span>
              </div>
              <div className="info-row">
                <span className="label">Network:</span>
                <span className="value network">{CONFIG.network}</span>
              </div>
            </div>
          ) : (
            <p className="loading-text">Cargando información del vault...</p>
          )}
        </section>

        {/* ═══ User Balance Card ═══ */}
        {walletAddress && (
          <section className="card balance-card">
            <h2>Tu Balance en el Vault</h2>
            {userBalance ? (
              <div className="balance-info">
                <div className="info-row">
                  <span className="label">dfTokens (shares):</span>
                  <span className="value">{formatNumber(toTokens(userBalance.dfTokens || '0'))}</span>
                </div>
                <div className="info-row highlight">
                  <span className="label">Balance assets:</span>
                  <span className="value">
                    {userBalance.underlyingBalance?.[0]
                      ? formatNumber(toTokens(userBalance.underlyingBalance[0]))
                      : '0'} tokens
                  </span>
                </div>
              </div>
            ) : (
              <p className="loading-text">Cargando balance...</p>
            )}
          </section>
        )}

        {/* ═══ Actions ═══ */}
        {walletAddress && (
          <div className="actions-grid">
            {/* ─── Deposit Form ─── */}
            <section className="card action-card">
              <h2>Depositar</h2>
              <div className="form-group">
                <label htmlFor="depositAmount">Monto (tokens)</label>
                <input
                  type="number"
                  id="depositAmount"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  disabled={loading}
                />
              </div>
              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="investOnDeposit"
                  checked={investOnDeposit}
                  onChange={(e) => setInvestOnDeposit(e.target.checked)}
                  disabled={loading}
                />
                <label htmlFor="investOnDeposit">Invertir automáticamente</label>
              </div>
              <button
                onClick={handleDeposit}
                className="btn-primary"
                disabled={loading || !depositAmount}
              >
                {loading ? 'Procesando...' : 'Depositar'}
              </button>
            </section>

            {/* ─── Withdraw Form ─── */}
            <section className="card action-card">
              <h2>Retirar</h2>
              <div className="form-group">
                <label htmlFor="withdrawAmount">Monto (tokens)</label>
                <input
                  type="number"
                  id="withdrawAmount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  disabled={loading}
                />
              </div>
              <button
                onClick={handleWithdraw}
                className="btn-primary"
                disabled={loading || !withdrawAmount}
              >
                {loading ? 'Procesando...' : 'Retirar'}
              </button>
            </section>
          </div>
        )}

        {/* ═══ Info cuando no hay wallet conectada ═══ */}
        {!walletAddress && (
          <section className="card connect-prompt">
            <p>Conecta tu wallet para ver tu balance y realizar operaciones.</p>
            <button onClick={connectWallet} className="btn-primary" disabled={loading}>
              Conectar Wallet
            </button>
          </section>
        )}
      </main>

      {/* ═══ Footer ═══ */}
      <footer className="footer">
        <p>
          Demo de integración con{' '}
          <a href="https://defindex.io" target="_blank" rel="noopener noreferrer">
            DeFindex
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
