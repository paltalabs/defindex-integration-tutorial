# Notas de Desarrollo - DeFindex Integration Demos

Documentación de lecciones aprendidas, errores comunes y soluciones encontradas durante el desarrollo de las demos.

---

## 1. Autenticación API

### Problema encontrado
La API de DeFindex requiere autenticación con API Key para **todos los endpoints**, incluso los públicos como vault info.

### Solución
Incluir el header `Authorization: Bearer <API_KEY>` en todas las requests.

```bash
# Ejemplo cURL
curl -s "https://api.defindex.io/vault/${VAULT}?network=${NETWORK}" \
    -H "Authorization: Bearer ${API_KEY}"
```

```typescript
// Ejemplo fetch
const response = await fetch(url, {
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
  }
});
```

### Cómo obtener API Key
1. Registrarse en https://api.defindex.io
2. Iniciar sesión
3. Ir a Settings → API Keys
4. Generar nueva key (formato: `sk_xxx...`)

---

## 2. Estructura Real de Respuestas API

### GET /vault/:address - Vault Info

```json
{
    "name": "DeFindex-Vault-Defindex Vault",
    "symbol": "DFXV",
    "roles": {
        "manager": "GXXX...",
        "emergencyManager": "GXXX...",
        "rebalanceManager": "GXXX...",
        "feeReceiver": "GXXX..."
    },
    "assets": [
        {
            "address": "CXXX...",
            "name": "native",
            "symbol": "native",
            "strategies": [
                {
                    "address": "CXXX...",
                    "name": "XLM Blend Strategy",
                    "paused": false
                }
            ]
        }
    ],
    "totalManagedFunds": [
        {
            "asset": "CXXX...",
            "idle_amount": "100060000000",
            "invested_amount": "0",
            "strategy_allocations": [
                {
                    "amount": "0",
                    "paused": false,
                    "strategy_address": "CXXX..."
                }
            ],
            "total_amount": "100060000000"
        }
    ],
    "feesBps": {
        "vaultFee": 100,
        "defindexFee": 2000
    },
    "apy": 9.51
}
```

**Notas importantes:**
- `totalManagedFunds` es un **array** (un elemento por cada asset)
- `apy` viene incluido en la respuesta principal (no necesita endpoint separado)
- Los montos están en **stroops** (7 decimales). Dividir por 10,000,000 para obtener tokens.
- `feesBps` usa basis points (100 bps = 1%)

### GET /vault/:address/balance - User Balance

```json
{
    "dfTokens": "5997001",
    "underlyingBalance": [
        "10000998788"
    ]
}
```

**Notas importantes:**
- `dfTokens` son las shares del usuario en el vault
- `underlyingBalance` es un **array** (un elemento por cada asset subyacente)
- Ambos valores son **strings**, no números
- Valores en stroops (7 decimales)

### POST /vault/:address/deposit - Deposit

**Request:**
```json
{
    "amounts": [1000000],
    "caller": "GXXX...",
    "invest": false,
    "slippageBps": 100
}
```

**Response:**
```json
{
    "xdr": "AAAAAgAAAA...",
    "unsignedTransaction": "AAAAAgAAAA..."
}
```

**Notas:**
- `amounts` es un **array** porque un vault puede contener múltiples tokens
  - El orden debe coincidir con el orden de assets en el vault
  - Ejemplo vault con 2 tokens: `"amounts": [monto_XLM, monto_USDC]`
- `invest`: si `true`, invierte automáticamente en estrategias
- `slippageBps`: tolerancia de slippage en basis points (100 = 1%)
- La respuesta puede tener `xdr` o `unsignedTransaction` (verificar ambos)

### POST /vault/:address/withdraw - Withdraw

**Request:**
```json
{
    "amounts": [1000000],
    "caller": "GXXX...",
    "slippageBps": 100
}
```

---

## 3. Errores Comunes

### Error: "Forbidden"
**Causa:** Falta API Key o es inválida.
**Solución:** Verificar que `Authorization: Bearer <API_KEY>` está incluido en los headers.

### Error: Montos incorrectos
**Causa:** No convertir correctamente entre tokens y stroops.
**Solución:**
- Para mostrar: dividir por 10,000,000
- Para enviar: multiplicar por 10,000,000

```bash
# Bash
format_amount() {
    echo "scale=7; $1 / 10000000" | bc
}
```

```typescript
// TypeScript
const toTokens = (stroops: string) => Number(stroops) / 10_000_000;
const toStroops = (tokens: number) => Math.floor(tokens * 10_000_000);
```

### Error: Parseo de arrays
**Causa:** Asumir que campos como `totalManagedFunds` o `underlyingBalance` son valores simples.
**Solución:** Siempre tratarlos como arrays y acceder por índice.

```typescript
// Correcto
const tvl = response.totalManagedFunds[0]?.total_amount;
const balance = response.underlyingBalance[0];

// Incorrecto
const tvl = response.totalManagedFunds.total_amount; // ❌
```

---

## 4. Diferencias con Documentación SDK

La documentación del SDK puede estar desactualizada. Campos reales encontrados:

| Documentación SDK | API Real |
|-------------------|----------|
| `shares` | `dfTokens` |
| `totalAmount` | `total_amount` |
| `underlyingBalance` (número) | `underlyingBalance` (array) |

**Recomendación:** Siempre probar con requests reales y verificar la estructura de respuesta.

---

## 5. Flujo de Transacciones

```
1. Generar XDR (POST /deposit o /withdraw)
         ↓
2. Recibir XDR sin firmar
         ↓
3. Firmar XDR con wallet del usuario
   - Frontend: Stellar Wallets Kit
   - Backend: stellar-sdk con secret key
   - CLI: Stellar Laboratory
         ↓
4. Enviar XDR firmado (POST /send)
         ↓
5. Recibir confirmación con hash de transacción
```

---

## 6. Endpoints Disponibles

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/vault/:address` | GET | Info del vault (incluye APY, TVL) |
| `/vault/:address/apy` | GET | Solo APY (redundante si usas vault info) |
| `/vault/:address/balance` | GET | Balance del usuario |
| `/vault/:address/deposit` | POST | Generar XDR de depósito |
| `/vault/:address/withdraw` | POST | Generar XDR de retiro |
| `/vault/:address/withdraw-shares` | POST | Retiro por cantidad de shares |
| `/send` | POST | Enviar transacción firmada |

**Query params comunes:**
- `network`: `mainnet` o `testnet`
- `from`: dirección del usuario (para balance)

---

## 7. Direcciones de Prueba (Testnet)

```bash
# Vault XLM en testnet
VAULT_ADDRESS="CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6"

# XLM nativo en testnet
XLM_ADDRESS="CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC"

# USDC en testnet
USDC_ADDRESS="CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75"
```

---

## 8. Tips para Desarrollo

### Validaciones recomendadas
1. Verificar que API_KEY está configurada antes de hacer requests
2. Validar que las direcciones Stellar tienen el formato correcto (56 caracteres, empieza con G o C)
3. Verificar que los montos son positivos y en el formato correcto

### Manejo de errores
```typescript
// Verificar múltiples formatos de error
if (response.error) { /* error string */ }
if (response.statusCode) { /* error HTTP */ }
if (response.message) { /* error con mensaje */ }
```

### Variables de entorno sugeridas
```env
# API
DEFINDEX_API_URL=https://api.defindex.io
DEFINDEX_API_KEY=sk_xxx...

# Network
NETWORK=testnet  # o mainnet

# Vault
VAULT_ADDRESS=CXXX...

# Usuario
USER_ADDRESS=GXXX...
```

---

## 9. Checklist Pre-Desarrollo

- [ ] Obtener API Key de DeFindex
- [ ] Decidir network (testnet para desarrollo, mainnet para producción)
- [ ] Tener cuenta Stellar con fondos (testnet: usar friendbot)
- [ ] Instalar dependencias necesarias (stellar-sdk, etc.)
- [ ] Configurar variables de entorno
- [ ] Probar conexión con endpoint de health o vault info

---

## 10. Recursos Útiles

- **API Base URL:** https://api.defindex.io
- **API Docs:** https://api.defindex.io/docs
- **Stellar Laboratory:** https://laboratory.stellar.org
- **Testnet Friendbot:** https://friendbot.stellar.org?addr=GXXX...
- **SDK npm:** https://www.npmjs.com/package/@defindex/sdk
- **Stellar SDK:** https://www.npmjs.com/package/@stellar/stellar-sdk
