/**
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                                                                           ║
 * ║   DeFindex Integration Demo - Backend Node.js                             ║
 * ║                                                                           ║
 * ║   Este archivo demuestra cómo integrar DeFindex en un backend Node.js     ║
 * ║   usando la API REST con fetch nativo.                                    ║
 * ║                                                                           ║
 * ║   Uso:                                                                    ║
 * ║     pnpm start vault-info                                                 ║
 * ║     pnpm start balance [address]                                          ║
 * ║     pnpm start deposit <amount> [--invest]                                ║
 * ║     pnpm start withdraw <amount>                                          ║
 * ║     pnpm start send <xdr>                                                 ║
 * ║                                                                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 */

import 'dotenv/config';

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 1: CONFIGURACIÓN
 *
 * Variables de entorno y constantes necesarias para conectar con la API.
 * ═══════════════════════════════════════════════════════════════════════════ */

const CONFIG = {
  // URL base de la API de DeFindex
  apiUrl: process.env.API_URL || 'https://api.defindex.io',

  // API Key para autenticación (REQUERIDA en todos los endpoints)
  apiKey: process.env.API_KEY || '',

  // Red: 'testnet' o 'mainnet'
  network: process.env.NETWORK || 'testnet',

  // Dirección del vault con el que interactuar
  vaultAddress: process.env.VAULT_ADDRESS || '',

  // Dirección Stellar del usuario
  userAddress: process.env.USER_ADDRESS || '',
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
  apy: number;  // APY viene incluido en vault info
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
    idle_amount: string;      // snake_case, no camelCase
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
  hash?: string;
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
  return `${address.slice(0, 8)}...${address.slice(-4)}`;
}

/** Valida que la configuración básica esté presente */
function validateConfig(): void {
  if (!CONFIG.apiKey || CONFIG.apiKey.includes('xxxxxxxx')) {
    console.error('\n❌ Error: API_KEY no está configurada\n');
    console.log('Para obtener una API key:');
    console.log('  1. Regístrate en https://api.defindex.io');
    console.log('  2. Genera una API key en el dashboard');
    console.log('  3. Configúrala en el archivo .env\n');
    process.exit(1);
  }
  if (!CONFIG.vaultAddress) {
    console.error('❌ Error: VAULT_ADDRESS no está configurada');
    process.exit(1);
  }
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
 * SECCIÓN 5: MÉTODOS DE INTERACCIÓN CON DEFINDEX
 *
 * Funciones que encapsulan las operaciones principales del vault:
 * - getVaultInfo: Obtener información del vault
 * - getUserBalance: Obtener balance del usuario
 * - generateDeposit: Generar XDR para depositar
 * - generateWithdraw: Generar XDR para retirar
 * - sendTransaction: Enviar transacción firmada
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
async function generateDeposit(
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
async function generateWithdraw(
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
 * SECCIÓN 6: FUNCIONES PARA MOSTRAR RESULTADOS
 *
 * Funciones que formatean y muestran los resultados de cada operación.
 * ═══════════════════════════════════════════════════════════════════════════ */

/** Muestra la información del vault de forma legible */
function displayVaultInfo(info: VaultInfo): void {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║         INFORMACIÓN DEL VAULT              ║');
  console.log('╚════════════════════════════════════════════╝\n');

  console.log(`  Nombre:  ${info.name}`);
  console.log(`  Símbolo: ${info.symbol}`);

  // APY
  console.log('\n  ─── APY ───');
  console.log(`  APY actual: ${info.apy}%`);

  // TVL (Total Value Locked)
  console.log('\n  ─── Total Managed Funds (TVL) ───');
  for (const fund of info.totalManagedFunds) {
    const totalTokens = toTokens(fund.total_amount);
    console.log(`  Asset: ${shortAddress(fund.asset)}`);
    console.log(`    Total: ${formatNumber(totalTokens)} tokens`);
    console.log(`    Idle:     ${fund.idle_amount} stroops`);
    console.log(`    Invested: ${fund.invested_amount} stroops`);
  }

  // Fees
  console.log('\n  ─── Fees ───');
  if (info.feesBps) {
    console.log(`  Vault Fee:    ${info.feesBps.vaultFee} bps (${bpsToPercent(info.feesBps.vaultFee)}%)`);
    console.log(`  DeFindex Fee: ${info.feesBps.defindexFee} bps (${bpsToPercent(info.feesBps.defindexFee)}%)`);
  }

  // Assets y estrategias
  console.log('\n  ─── Estrategias ───');
  for (const asset of info.assets) {
    for (const strategy of asset.strategies) {
      console.log(`  • ${strategy.name}`);
      console.log(`    Paused: ${strategy.paused}`);
    }
  }

  console.log('\n✅ Información obtenida correctamente\n');
}

/** Muestra el balance del usuario de forma legible */
function displayBalance(balance: UserBalance, userAddress: string): void {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║           BALANCE EN EL VAULT              ║');
  console.log('╚════════════════════════════════════════════╝\n');

  console.log(`  Usuario: ${shortAddress(userAddress)}`);

  // dfTokens (shares)
  const dfTokens = balance.dfTokens || '0';
  console.log(`\n  dfTokens (shares): ${formatNumber(toTokens(dfTokens))}`);
  console.log(`    Raw: ${dfTokens} stroops`);

  // Underlying Balance (es un ARRAY)
  console.log('\n  ─── Underlying Balance ───');
  if (balance.underlyingBalance?.length > 0) {
    balance.underlyingBalance.forEach((amount, i) => {
      console.log(`  Asset ${i + 1}: ${formatNumber(toTokens(amount))} tokens`);
      console.log(`    Raw: ${amount} stroops`);
    });
  } else {
    console.log('  Sin balance de assets');
  }

  console.log('\n✅ Balance obtenido correctamente\n');
}

/** Muestra el XDR generado */
function displayXdr(xdr: string, operation: string): void {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log(`║        XDR DE ${operation.toUpperCase().padEnd(16)}          ║`);
  console.log('╚════════════════════════════════════════════╝\n');

  console.log('  XDR (sin firmar):');
  console.log(`  ${xdr.slice(0, 60)}...`);
  console.log(`\n  Longitud: ${xdr.length} caracteres`);

  console.log('\n  ─── Próximos pasos ───');
  console.log('  1. Copia el XDR completo');
  console.log('  2. Fírmalo en: https://laboratory.stellar.org');
  console.log('  3. Envíalo con: pnpm start send <xdr_firmado>');

  console.log('\n✅ XDR generado correctamente\n');

  // Mostrar XDR completo al final para copiar
  console.log('─── XDR COMPLETO (copiar) ───');
  console.log(xdr);
}

/** Muestra el resultado de enviar una transacción */
function displaySendResult(result: SendResponse): void {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║        TRANSACCIÓN ENVIADA                 ║');
  console.log('╚════════════════════════════════════════════╝\n');

  if (result.hash) {
    console.log(`  Hash: ${result.hash}`);
    const explorer = CONFIG.network === 'mainnet'
      ? 'https://stellar.expert/explorer/public'
      : 'https://stellar.expert/explorer/testnet';
    console.log(`\n  Ver en explorer:`);
    console.log(`  ${explorer}/tx/${result.hash}`);
  }

  if (result.status) {
    console.log(`  Status: ${result.status}`);
  }

  console.log('\n✅ Transacción enviada correctamente\n');
}

/** Muestra el mensaje de ayuda */
function displayHelp(): void {
  console.log(`
╔═══════════════════════════════════════════════════════════════════════════╗
║                     DeFindex Integration Demo                             ║
╚═══════════════════════════════════════════════════════════════════════════╝

  Uso: pnpm start <comando> [opciones]

  Comandos disponibles:

    vault-info              Muestra información del vault (APY, TVL, fees)

    balance [address]       Muestra el balance en el vault
                            Si no se especifica address, usa USER_ADDRESS

    deposit <amount>        Genera XDR para depositar tokens
      --invest              Invertir automáticamente en estrategias

    withdraw <amount>       Genera XDR para retirar tokens

    send <xdr>              Envía una transacción firmada

  Ejemplos:

    pnpm start vault-info
    pnpm start balance
    pnpm start balance GABC...XYZ
    pnpm start deposit 10
    pnpm start deposit 5 --invest
    pnpm start withdraw 10
    pnpm start send "AAAAAgAAAA..."

  Configuración (.env):

    API_KEY         Tu API key de DeFindex (REQUERIDO)
    VAULT_ADDRESS   Dirección del vault
    USER_ADDRESS    Tu dirección Stellar
    NETWORK         testnet o mainnet
`);
}

/* ═══════════════════════════════════════════════════════════════════════════
 * SECCIÓN 7: PUNTO DE ENTRADA (CLI)
 *
 * Parsea los argumentos de línea de comando y ejecuta la operación solicitada.
 * ═══════════════════════════════════════════════════════════════════════════ */

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];

  // Mostrar ayuda si no hay comando
  if (!command || command === '--help' || command === '-h') {
    displayHelp();
    return;
  }

  // Validar configuración
  validateConfig();

  console.log(`\n  Vault:   ${shortAddress(CONFIG.vaultAddress)}`);
  console.log(`  Network: ${CONFIG.network}`);

  try {
    switch (command) {
      // ─── VAULT INFO ───
      case 'vault-info': {
        const info = await getVaultInfo();
        displayVaultInfo(info);
        break;
      }

      // ─── BALANCE ───
      case 'balance': {
        const address = args[1] || CONFIG.userAddress;
        if (!address || address.includes('XXXXXXXX')) {
          console.error('\n❌ Especifica una dirección o configura USER_ADDRESS');
          process.exit(1);
        }
        const balance = await getUserBalance(address);
        displayBalance(balance, address);
        break;
      }

      // ─── DEPOSIT ───
      case 'deposit': {
        const amount = parseFloat(args[1]);
        if (!amount || amount <= 0) {
          console.error('\n❌ Especifica un monto válido: pnpm start deposit <amount>');
          process.exit(1);
        }
        if (!CONFIG.userAddress || CONFIG.userAddress.includes('XXXXXXXX')) {
          console.error('\n❌ Configura USER_ADDRESS en .env');
          process.exit(1);
        }
        const invest = args.includes('--invest');
        console.log(`\n  Monto: ${amount} tokens (${toStroops(amount)} stroops)`);
        console.log(`  Invest: ${invest}`);
        const xdr = await generateDeposit(amount, CONFIG.userAddress, invest);
        displayXdr(xdr, 'depósito');
        break;
      }

      // ─── WITHDRAW ───
      case 'withdraw': {
        const amount = parseFloat(args[1]);
        if (!amount || amount <= 0) {
          console.error('\n❌ Especifica un monto válido: pnpm start withdraw <amount>');
          process.exit(1);
        }
        if (!CONFIG.userAddress || CONFIG.userAddress.includes('XXXXXXXX')) {
          console.error('\n❌ Configura USER_ADDRESS en .env');
          process.exit(1);
        }
        console.log(`\n  Monto: ${amount} tokens (${toStroops(amount)} stroops)`);
        const xdr = await generateWithdraw(amount, CONFIG.userAddress);
        displayXdr(xdr, 'retiro');
        break;
      }

      // ─── SEND ───
      case 'send': {
        const xdr = args[1];
        if (!xdr || xdr.length < 100) {
          console.error('\n❌ Especifica un XDR válido: pnpm start send <xdr>');
          process.exit(1);
        }
        const result = await sendTransaction(xdr);
        if (result.error) {
          console.error(`\n❌ Error: ${result.error}`);
          process.exit(1);
        }
        displaySendResult(result);
        break;
      }

      default:
        console.error(`\n❌ Comando desconocido: ${command}`);
        displayHelp();
        process.exit(1);
    }
  } catch (error) {
    console.error('\n❌ Error:', (error as Error).message);
    process.exit(1);
  }
}

// Ejecutar
main();
