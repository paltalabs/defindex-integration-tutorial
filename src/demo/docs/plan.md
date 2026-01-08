# Demo Scripts - DeFindex Integration

## Contexto
Crear scripts de ejemplo para integrar DeFindex en diferentes entornos.
Estos ejemplos servirán como punto de partida para desarrolladores.

## Objetivo
Demostrar operaciones básicas: info vault, balances (XLM, USDC, shares), deposit, withdraw.

---

## Estado Actual

| Demo | Estado | Progreso |
|------|--------|----------|
| CLI con cURL | ✅ Completado | 100% |
| Backend Node.js + API | ✅ Completado | 100% |
| Frontend React + API | ✅ Completado | 100% |

---

## Aprendizajes Clave (de cli-curl)

> Documentación completa en [notas-desarrollo.md](./notas-desarrollo.md)

### 1. Autenticación Requerida
La API requiere `Authorization: Bearer <API_KEY>` en **todos** los endpoints.

```typescript
headers: {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json'
}
```

### 2. Estructura de Respuestas (actualizada)

**Vault Info** incluye APY directamente:
```json
{
  "name": "...",
  "symbol": "...",
  "apy": 9.51,
  "totalManagedFunds": [{ "total_amount": "100060000000", ... }],
  "feesBps": { "vaultFee": 100, "defindexFee": 2000 }
}
```

**User Balance** usa campos diferentes al SDK:
```json
{
  "dfTokens": "5997001",           // NO "shares"
  "underlyingBalance": ["10000998788"]  // ES UN ARRAY
}
```

### 3. Conversión de Montos
- Todos los montos están en **stroops** (7 decimales)
- `1 token = 10,000,000 stroops`

```typescript
const toTokens = (stroops: string) => Number(stroops) / 10_000_000;
const toStroops = (tokens: number) => Math.floor(tokens * 10_000_000);
```

### 4. Campos Array (¡Importante!)
Un vault puede contener **múltiples tokens**. Por eso estos campos son **arrays**:
- `totalManagedFunds[]` - un elemento por cada asset del vault
- `underlyingBalance[]` - un elemento por cada asset del vault
- `amounts[]` - en requests de deposit/withdraw (un monto por cada asset)

El orden de los elementos debe coincidir con el orden de assets en el vault.
Ejemplo vault XLM+USDC: `"amounts": [monto_XLM, monto_USDC]`

### 5. Diferencias Doc SDK vs API Real

| Documentación | API Real |
|---------------|----------|
| `shares` | `dfTokens` |
| `totalAmount` | `total_amount` |
| `underlyingBalance` (número) | `underlyingBalance` (array) |

---

## Demos a crear

### 1. Frontend React + SDK
- **Stack:** React, @defindex/sdk, @stellar/stellar-sdk, Stellar-Wallets-Kit
- **Referencia:** [DeFindex dApp](https://github.com/paltalabs/defindex/tree/main/apps/dapp)
- **Funcionalidades:**
  - [ ] Conexión de wallet (Freighter, etc.)
  - [ ] Mostrar info del vault (nombre, símbolo, APY, TVL)
  - [ ] Mostrar balance en el vault (dfTokens + underlying)
  - [ ] Depositar tokens
  - [ ] Retirar tokens
- **Consideraciones:**
  - El SDK abstrae la autenticación con API Key
  - Verificar si el SDK maneja correctamente los campos actualizados

### 2. Backend Node.js + API ✅ COMPLETADO
- **Stack:** Node.js 18+, TypeScript, dotenv, fetch nativo
- **Archivo único:** `src/index.ts` con secciones organizadas
- **Funcionalidades:**
  - [x] Consultar info del vault
  - [x] Consultar balance en el vault
  - [x] Generar XDR de deposit
  - [x] Generar XDR de withdraw
  - [x] Enviar transacciones firmadas
- **Uso:** `pnpm start <comando> [opciones]`

### 3. Frontend React + API Fetch
- **Stack:** React, @stellar/stellar-sdk, Stellar-Wallets-Kit
- **Referencia:** [API Docs](https://api.defindex.io/docs), [Postman Collection](./postman_collection.json)
- **Funcionalidades:**
  - [ ] Conexión de wallet (Freighter, etc.)
  - [ ] Mostrar info del vault (fetch directo a API)
  - [ ] Mostrar balance en el vault
  - [ ] Depositar tokens (fetch XDR + firmar con wallet)
  - [ ] Retirar tokens (fetch XDR + firmar con wallet)
- **Consideraciones:**
  - Usar los aprendizajes de cli-curl para parsear respuestas
  - API Key debe estar en backend o variable de entorno segura

### 4. CLI con cURL ✅ COMPLETADO
- **Stack:** Bash, curl, jq, bc
- **Archivo único:** `defindex.sh` con secciones organizadas
- **Funcionalidades:**
  - [x] Info vault + APY + TVL + Fees
  - [x] Balance usuario (dfTokens + underlying)
  - [x] Generar XDR de depósito
  - [x] Generar XDR de retiro
  - [x] Enviar transacción firmada
- **Uso:** `./defindex.sh <comando> [opciones]`

---

## Recursos de referencia

### Repositorios
- [Stellar Demo Wallet](https://github.com/stellar/stellar-demo-wallet) — Estructura de proyecto
- [Stellar Wallets Kit](https://github.com/Creit-Tech/Stellar-Wallets-Kit) — Conexión multi-wallet
- [DeFindex dApp](https://github.com/paltalabs/defindex/tree/main/apps/dapp) — Integración con Wallets Kit
- [DeFindex SDK](https://github.com/paltalabs/defindex-sdk) — Código fuente del SDK

### Paquetes npm
- [@defindex/sdk](https://www.npmjs.com/package/@defindex/sdk) — SDK principal
- [@stellar/stellar-sdk](https://www.npmjs.com/package/@stellar/stellar-sdk) — Interacción con Soroban

### Documentación
- [DeFindex API](https://api.defindex.io/docs) — Endpoints REST
- [Postman Collection](./postman_collection.json) — Colección lista para importar
- [Notas de Desarrollo](./notas-desarrollo.md) — Aprendizajes y errores comunes

---

## Configuración Base (para todas las demos)

### Variables de entorno
```env
# API
VITE_API_URL=https://api.defindex.io
VITE_API_KEY=sk_xxx...  # ⚠️ No exponer en frontend público

# Network
VITE_NETWORK=testnet

# Vault de prueba (testnet)
VITE_VAULT_ADDRESS=CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6
```

### Direcciones de prueba (Testnet)
```
Vault XLM:  CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6
XLM Token:  CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
USDC Token: CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75
```

---

## Herramientas disponibles
- **MCP:** deepwiki, sequential-thinking
- **CLI:** git, pnpm, curl
- **Comandos útiles:**
  - `pnpm create vite` — Scaffold React
  - `pnpm add @defindex/sdk @stellar/stellar-sdk`
  - `pnpm add @creit.tech/stellar-wallets-kit`

## Constraints
- Package manager: `pnpm`
- Documentación: español
- Cada demo con su README.md
- Seguir guía de estilo visual DeFindex (ver READMEs de frontend)

## Output esperado

> Cada demo tiene un único archivo principal organizado en secciones
> para facilitar el aprendizaje durante el videotutorial.

```
src/demo/
├── docs/
│   ├── plan.md                 ✅
│   ├── notas-desarrollo.md     ✅
│   └── postman_collection.json ✅
├── cli-curl/                   ✅ COMPLETADO
│   ├── README.md               ✅
│   └── defindex.sh             ✅  (script único)
├── backend-node/               ✅ COMPLETADO
│   ├── README.md               ✅
│   ├── package.json            ✅
│   ├── .env.example            ✅
│   └── src/
│       └── index.ts            ✅  (archivo único)
└── frontend-api/               ✅ COMPLETADO
    ├── README.md               ✅
    ├── package.json            ✅
    ├── vite.config.ts          ✅
    ├── index.html              ✅
    ├── .env.example            ✅
    └── src/
        ├── main.tsx            ✅
        ├── App.tsx             ✅  (archivo único)
        └── App.css             ✅
```

## Estructura de archivos de demo

Cada archivo de demo sigue esta estructura de secciones:

```
╔═══════════════════════════════════════════╗
║  SECCIÓN 1: CONFIGURACIÓN                 ║
║  Variables de entorno y constantes        ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 2: TIPOS DE DATOS                ║
║  Interfaces / Estructuras                 ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 3: FUNCIONES HELPER              ║
║  Conversiones y utilidades                ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 4: CLIENTE API                   ║
║  Peticiones HTTP con autenticación        ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 5: MÉTODOS DE INTERACCIÓN        ║
║  vault-info, balance, deposit, etc.       ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 6: MOSTRAR RESULTADOS            ║
║  Formateo de output                       ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 7: CLI / PUNTO DE ENTRADA        ║
║  Parseo de argumentos                     ║
╚═══════════════════════════════════════════╝
```
