# Frontend React + DeFindex API

Demo de integración de DeFindex en una aplicación React utilizando la API REST.

## Stack

- **React** - Framework de UI
- **@stellar/stellar-sdk** - SDK de Stellar/Soroban (para firmar transacciones)
- **Stellar-Wallets-Kit** - Conexión multi-wallet (Freighter, Lobstr, etc.)
- **fetch** - Llamadas HTTP a la API

## Requisitos previos

- Node.js >= 18
- pnpm
- Extensión de wallet Stellar (Freighter recomendado)

## Instalación

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

## Funcionalidades

- [ ] Conexión de wallet (Freighter, Lobstr, etc.)
- [ ] Mostrar información del vault (via API)
- [ ] Mostrar balance XLM del usuario
- [ ] Mostrar balance USDC del usuario
- [ ] Mostrar balance en el vault (shares)
- [ ] Depositar tokens (fetch XDR + firmar)
- [ ] Retirar tokens (fetch XDR + firmar)

## Estructura del proyecto

```
frontend-api/
├── README.md
├── package.json
└── src/
    ├── api/
    │   └── defindex.ts
    ├── components/
    │   ├── WalletConnect.tsx
    │   ├── VaultInfo.tsx
    │   ├── Balances.tsx
    │   ├── DepositForm.tsx
    │   └── WithdrawForm.tsx
    ├── App.tsx
    └── main.tsx
```

## Endpoints de la API

Base URL: `https://api.defindex.io`

### Obtener información del vault

```http
GET /vault/:vaultAddress?network=mainnet
```

### Obtener balance del usuario en el vault

```http
GET /vault/:vaultAddress/balance?from=GXXXX&network=mainnet
```

### Generar XDR de depósito

```http
POST /vault/:vaultAddress/deposit?network=mainnet
Content-Type: application/json

{
  "amounts": [1000000],
  "caller": "GXXXX...",
  "invest": false,
  "slippageBps": 100
}
```

**Respuesta:** XDR de la transacción a firmar

### Generar XDR de retiro

```http
POST /vault/:vaultAddress/withdraw?network=mainnet
Content-Type: application/json

{
  "amounts": [1000000],
  "caller": "GXXXX...",
  "slippageBps": 100
}
```

**Respuesta:** XDR de la transacción a firmar

### Enviar transacción firmada

```http
POST /send?network=mainnet
Content-Type: application/json

{
  "xdr": "AAAA..."
}
```

## Flujo de operaciones

1. **Obtener XDR** - Llamar al endpoint (deposit/withdraw)
2. **Firmar XDR** - Usar la wallet del usuario
3. **Enviar transacción** - POST al endpoint `/send`

## Ejemplo de uso

```typescript
// 1. Obtener XDR de depósito
const response = await fetch(
  `https://api.defindex.io/vault/${vaultAddress}/deposit?network=mainnet`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amounts: [1000000],
      caller: userPublicKey,
      invest: false,
      slippageBps: 100,
    }),
  }
);
const { xdr } = await response.json();

// 2. Firmar con wallet (usando Stellar Wallets Kit)
const signedXdr = await kit.signTransaction(xdr);

// 3. Enviar transacción firmada
await fetch(`https://api.defindex.io/send?network=mainnet`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ xdr: signedXdr }),
});
```

## Variables de entorno

```env
VITE_API_URL=https://api.defindex.io
VITE_VAULT_ADDRESS=CA2FIPJ7U6BG3N7EOZFI74XPJZOEOD4TYWXFVCIO5VDCHTVAGS6F4UKK
VITE_NETWORK=mainnet
```

---
## Referencias

- [DeFindex API Docs](https://api.defindex.io/docs)
- [Postman Collection](../docs/postman_collection.json)
- [Stellar Wallets Kit](https://github.com/Creit-Tech/Stellar-Wallets-Kit)
- [Stellar SDK](https://www.npmjs.com/package/@stellar/stellar-sdk)
