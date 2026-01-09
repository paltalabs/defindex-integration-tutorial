# Tutorial: Integración DeFindex para Wallets

## Video Principal (YouTube - ~6:45 minutos)

---

## PARTE 1: INTRODUCCIÓN

### CLIP 1: INTRO (0:00 - 0:20) — *20 seg*

**[VISUAL: Speaker en pantalla o logo DeFindex animado]**

> "¿Quieres integrar yield automático en tu wallet? En este tutorial te voy a mostrar cómo conectar tu aplicación a DeFindex usando la API REST. Todo paso a paso."

---

### CLIP 2: PROBLEMA Y SOLUCIÓN (0:20 - 0:45) — *25 seg*

**[VISUAL: Diagrama de Wallet -> DeFindex -> Yield]**

> "DeFindex es un protocolo en Soroban que te permite ofrecer rendimientos DeFi a tus usuarios. Puedes integrarlo usando la API REST. También existe un SDK de TypeScript que mencionaremos al final."

---

### CLIP 3: EXPLICACIÓN DEL PROTOCOLO (0:45 - 1:15) — *30 seg*

**[VISUAL: Animación de Vault con estrategias/robots]**

> "Imagina una caja fuerte (vault) donde tus usuarios depositan sus tokens. Ahora imagina que dentro de esa caja hay múltiples robots que trabajan para generar yield (estrategias). DeFindex facilita todo esto, gestionando los depósitos, las estrategias y distribuyendo las ganancias y comisiones de manera rápida y segura."
*Mencionar non custodial y seguridad. son contratos inteligentes y publicos*
---

## PARTE 2: CONFIGURACIÓN DEL VAULT

### CLIP 4: ROLES DEL VAULT (1:15 - 1:45) — *30 seg*

**[VISUAL: Tabla de roles]**

> "Cada vault tiene 4 roles importantes para gestionar la seguridad y administración:"

| Rol | ID | Descripción |
|-----|-----|-------------|
| Emergency Manager | 0 | Puede pausar estrategias en emergencias |
| Fee Receiver | 1 | Recibe las comisiones del vault |
| Manager | 2 | Administra configuración general |
| Rebalance Manager | 3 | Puede rebalancear fondos entre estrategias |

> "Puedes asignar la misma address a todos los roles o diferentes según tu arquitectura."

---

## PARTE 3: USO DE LA API DE DEFINDEX

### CLIP 5: CONFIGURACIÓN INICIAL + API KEY (1:45 - 2:30) — *45 seg*

**[VISUAL: VS Code con código + Dashboard para API key]**

> "Antes de interactuar con el vault, necesitamos configurar tres cosas: la dirección del vault, la red, y una API key. La API key la obtienes desde el dashboard de DeFindex."

**[VISUAL: Muestra cómo obtener la API key desde el dashboard]**

> "Importante: todos los endpoints de la API requieren autenticación. Veamos la configuración básica:"

```javascript
// Config base
const API_BASE = 'https://api.defindex.io';
const API_KEY = 'sk_tu_api_key_aquí';
const VAULT_ADDRESS = 'CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6';
const NETWORK = 'testnet'; // o 'mainnet'

// Helper function CON autenticación
async function apiRequest(endpoint, body = null, method = 'GET') {
  const url = `${API_BASE}${endpoint}`;
  const options = {
    method,
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    }
  };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(url, options);
  return response.json();
}
```

---

### CLIP 6: INFO DEL VAULT + APY + TVL (2:30 - 3:15) — *45 seg*

**[VISUAL: Response JSON en terminal/Postman]**

> "Con una sola llamada obtenemos toda la información del vault: nombre, símbolo, APY actual y el TVL."

```javascript
// GET /vault/:vaultAddress - Incluye APY y TVL
const vaultInfo = await apiRequest(
  `/vault/${VAULT_ADDRESS}?network=${NETWORK}`
);

console.log('Vault:', vaultInfo.name, vaultInfo.symbol);
console.log('APY:', vaultInfo.apy + '%');

// TVL viene en totalManagedFunds (es un array, un elemento por cada asset)
const tvl = vaultInfo.totalManagedFunds[0].total_amount;
console.log('TVL:', tvl / 10_000_000, 'tokens');
```

> "Nota que totalManagedFunds es un array porque un vault puede manejar múltiples tokens. Los montos están en stroops, así que dividimos por 10 millones para obtener tokens."

---

### CLIP 7: OBTENER BALANCE DEL USUARIO (3:15 - 3:45) — *30 seg*

**[VISUAL: UI de wallet mostrando balance]**

> "Para ver cuánto tiene depositado un usuario consultamos su balance."

```javascript
// GET /vault/:vaultAddress/balance?from=userAddress
const userAddress = 'GXXX...';

const balanceData = await apiRequest(
  `/vault/${VAULT_ADDRESS}/balance?from=${userAddress}&network=${NETWORK}`
);

// dfTokens = shares del usuario en el vault
console.log('dfTokens:', balanceData.dfTokens);

// underlyingBalance es array (un elemento por cada asset)
console.log('Balance subyacente:', balanceData.underlyingBalance[0]);
```

> "Obtenemos dfTokens que son sus shares en el vault, y underlyingBalance que es el valor en tokens. Nota: underlyingBalance es un array porque el vault puede contener varios tokens."

---

### CLIP 8: DEPOSITAR (3:45 - 4:45) — *60 seg*

**[VISUAL: Flujo de depósito animado + código]**

> "Para depositar, hacemos un POST y la API nos devuelve una transacción XDR que el usuario debe firmar."

```javascript
// POST /vault/:vaultAddress/deposit
const depositResult = await apiRequest(
  `/vault/${VAULT_ADDRESS}/deposit?network=${NETWORK}`,
  {
    amounts: [10000000],       // Array: un monto por cada asset del vault
    caller: userAddress,       // Quien deposita
    invest: true,              // Auto-invertir en estrategias
    slippageBps: 100           // 1% slippage tolerance
  },
  'POST'
);

// La API devuelve el XDR sin firmar
const unsignedXdr = depositResult.xdr;

// El usuario firma con su wallet (Freighter, Albedo, etc.)
const signedXdr = await userWallet.signTransaction(unsignedXdr);

// Enviamos la transacción firmada
const sendResult = await apiRequest(
  `/send?network=${NETWORK}`,
  { xdr: signedXdr },
  'POST'
);

console.log('Depósito exitoso:', sendResult.hash);
```

> "El parámetro invest en true hace que los fondos se inviertan automáticamente en las estrategias del vault. Y el parámetro amounts es un array: si el vault maneja un solo token, pasas un solo elemento. Si maneja dos tokens como XLM y USDC, pasarías dos montos."

---

### CLIP 9: RETIRAR (4:45 - 5:30) — *45 seg*

**[VISUAL: Código con highlights]**

> "Para retirar hay dos opciones: por cantidad de tokens o por shares."

```javascript
// Opción 1: Retirar por cantidad de tokens
// POST /vault/:vaultAddress/withdraw
const withdrawByAmount = await apiRequest(
  `/vault/${VAULT_ADDRESS}/withdraw?network=${NETWORK}`,
  {
    amounts: [5000000],       // 0.5 tokens a retirar (array)
    caller: userAddress,
    slippageBps: 100
  },
  'POST'
);

// Opción 2: Retirar por shares (dfTokens)
// POST /vault/:vaultAddress/withdraw-shares
const withdrawByShares = await apiRequest(
  `/vault/${VAULT_ADDRESS}/withdraw-shares?network=${NETWORK}`,
  {
    shares: 49610635,         // dfTokens a quemar
    caller: userAddress,
    slippageBps: 100
  },
  'POST'
);

// Firmar y enviar igual que el depósito
const signedWithdraw = await userWallet.signTransaction(withdrawByAmount.xdr);
await apiRequest(`/send?network=${NETWORK}`, { xdr: signedWithdraw }, 'POST');
```

---

## PARTE 4: ALTERNATIVAS

### CLIP 10: MENCIÓN SDK (5:30 - 5:45) — *15 seg*

**[VISUAL: Gráfico comparativo SDK vs API]**

> "Si prefieres abstraer la complejidad de XDR y firmas, también existe el SDK de TypeScript. Lo encuentras en npm como @defindex/sdk. Pero para máxima flexibilidad, la API REST que vimos hoy es tu mejor opción."

---

## PARTE 5: CIERRE

### CLIP 11: RESUMEN (5:45 - 6:15) — *30 seg*

**[VISUAL: Checklist animado]**

> "Recapitulemos lo que aprendimos:"

- ✅ Configurar API Key y conexión
- ✅ Obtener info del vault (nombre, APY, TVL)
- ✅ Consultar balance de usuarios
- ✅ Realizar depósitos con firma
- ✅ Realizar retiros con firma

---

### CLIP 12: CTA (6:15 - 6:45) — *30 seg*

**[VISUAL: Links, QR codes y recursos]**

> "Ahora tienes todo lo necesario para integrar DeFindex en tu wallet. Te dejo los recursos:"

- Documentación: https://docs.defindex.io/
- API Docs: https://api.defindex.io/docs
- Postman Collection: [Link en descripción]

> "Si tienes dudas o necesitas ayuda técnica, únete a nuestro Discord donde el equipo y la comunidad están disponibles para ayudarte. Síguenos en Twitter para estar al día con las últimas actualizaciones, nuevas estrategias y anuncios. Todos los links están en la descripción. ¡Ahora sí, a buildear!"

---

## RESUMEN DE ENDPOINTS API

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/vault/:address` | GET | Info del vault (incluye APY, TVL) |
| `/vault/:address/apy` | GET | Solo APY (opcional) |
| `/vault/:address/balance?from=` | GET | Balance del usuario |
| `/vault/:address/deposit` | POST | Crear tx de depósito |
| `/vault/:address/withdraw` | POST | Crear tx de retiro (por amount) |
| `/vault/:address/withdraw-shares` | POST | Crear tx de retiro (por shares) |
| `/send` | POST | Enviar tx firmada |

**Headers requeridos en TODAS las requests:**
```
Authorization: Bearer <API_KEY>
Content-Type: application/json
```

---

## Notas de Producción

### Timing Total por Parte
| Parte | Clips | Duración |
|-------|-------|----------|
| Parte 1: Introducción | Clips 1-3 | 1 min 15 seg |
| Parte 2: Configuración | Clip 4 | 30 seg |
| Parte 3: API | Clips 5-9 | 3 min 45 seg |
| Parte 4: Alternativas | Clip 10 | 15 seg |
| Parte 5: Cierre | Clips 11-12 | 1 min |
| **TOTAL** | **12 clips** | **~6:45 minutos** |

---

## Tabla de Recursos Multimedia para Montaje

| Clip | Sección | Timestamp | Duración | Recursos Visuales |
|------|---------|-----------|----------|-------------------|
| 1 | Intro | 0:00 - 0:20 | 20 seg | Speaker / Logo DeFindex animado |
| 2 | Problema y Solución | 0:20 - 0:45 | 25 seg | Diagrama: Wallet → DeFindex → Yield |
| 3 | Explicación Protocolo | 0:45 - 1:15 | 30 seg | Animación: Vault + robots/estrategias |
| 4 | Roles del Vault | 1:15 - 1:45 | 30 seg | Tabla de roles (on-screen) |
| 5 | Config + API Key | 1:45 - 2:30 | 45 seg | VS Code + Dashboard API key |
| 6 | Info Vault + APY + TVL | 2:30 - 3:15 | 45 seg | Postman/Terminal con JSON response |
| 7 | Balance Usuario | 3:15 - 3:45 | 30 seg | Mockup UI wallet con balance |
| 8 | Depositar | 3:45 - 4:45 | 60 seg | Animación flujo depósito + código |
| 9 | Retirar | 4:45 - 5:30 | 45 seg | Código con highlights |
| 10 | Mención SDK | 5:30 - 5:45 | 15 seg | Gráfico comparativo SDK vs API |
| 11 | Resumen | 5:45 - 6:15 | 30 seg | Checklist animado |
| 12 | CTA | 6:15 - 6:45 | 30 seg | Links + QR codes + Redes sociales |

---

## Assets a Crear/Obtener

| # | Asset | Tipo | Usado en |
|---|-------|------|----------|
| 1 | Logo DeFindex animado | Motion Graphics | Clip 1 |
| 2 | Diagrama Wallet → DeFindex → Yield | Ilustración | Clip 2 |
| 3 | Animación Vault + Estrategias | Motion Graphics | Clip 3 |
| 4 | Tabla de roles | Gráfico on-screen | Clip 4 |
| 5 | Grabación Dashboard (API key) | Screen Recording | Clip 5 |
| 6 | Grabación VS Code / Postman | Screen Recording | Clips 5, 6, 9 |
| 7 | Mockup UI Wallet (Balance) | Diseño UI | Clip 7 |
| 8 | Animación flujo depósito | Motion Graphics | Clip 8 |
| 9 | Gráfico comparativo SDK vs API | Ilustración | Clip 10 |
| 10 | Checklist animado | Motion Graphics | Clip 11 |
| 11 | QR codes (docs, API, Discord) | Gráfico | Clip 12 |
