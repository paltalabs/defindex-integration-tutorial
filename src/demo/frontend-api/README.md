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
VITE_VAULT_ADDRESS=CXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_NETWORK=mainnet
```

---

## Guía de Estilo Visual DeFindex

Para mantener la identidad de marca, seguir estos lineamientos visuales.

### Paleta de Colores

#### Colores Principales
| Color | Hex | CSS Variable | Uso |
|-------|-----|--------------|-----|
| **Primary (Lime)** | `#D3FFB4` | `--color-primary` | CTAs, acentos, highlights |
| **Primary Hover** | `#E5FFCF` | `--color-primary-hover` | Estados hover |
| **Primary Dark** | `#afd395` | `--color-primary-dark` | Bordes, variaciones |

#### Fondos Oscuros
| Color | Hex | CSS Variable | Uso |
|-------|-----|--------------|-----|
| **Dark** | `#033036` | `--color-bg-dark` | Fondo principal |
| **Dark Cyan** | `#014751` | `--color-bg-secondary` | Fondo secundario |
| **Dark Cyan 2** | `#024852` | `--color-bg-card` | Cards, elementos |

#### Acentos
| Color | Hex | CSS Variable | Uso |
|-------|-----|--------------|-----|
| **Purple** | `#DEC9F4` | `--color-accent-purple` | Gradientes, texto destacado |
| **Light Cyan** | `#D3FBFF` | `--color-accent-cyan` | Texto secundario claro |
| **Orange** | `#FC5B31` | `--color-warning` | Alertas, warnings |
| **White** | `#FFFFFF` | `--color-text` | Texto principal |

### Variables CSS

```css
:root {
  /* Colores principales */
  --color-primary: #D3FFB4;
  --color-primary-hover: #E5FFCF;
  --color-primary-dark: #afd395;

  /* Fondos */
  --color-bg-dark: #033036;
  --color-bg-secondary: #014751;
  --color-bg-card: #024852;

  /* Acentos */
  --color-accent-purple: #DEC9F4;
  --color-accent-cyan: #D3FBFF;
  --color-warning: #FC5B31;
  --color-text: #FFFFFF;
}
```

### Gradientes Oficiales

```css
/* Gradiente Principal - Para textos destacados */
.gradient-text {
  background: linear-gradient(137deg, #FFFFFF -20%, #DEC9F4 40%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Gradiente Secundario - Headers grandes */
.gradient-header {
  background: linear-gradient(91deg, #FFF -20%, #DEC9F4 70%, #024852 101.37%);
}

/* Gradiente Purple - Fondos de cards */
.gradient-card {
  background: linear-gradient(137deg, #DEC9F4 -25%, #024852 100%);
}

/* Gradiente Green - Iconos, elementos activos */
.gradient-active {
  background: linear-gradient(137deg, #D3FFB4 7%, #024852 100%);
}

/* Fondo Radial Oscuro */
.gradient-bg {
  background: radial-gradient(circle at center, #014751 0%, #033036 100%);
}
```

### Tipografía

| Fuente | Uso |
|--------|-----|
| **Manrope** | Títulos principales, headers |
| **Familjen Grotesk** | Subtítulos, destacados |
| **Inter Tight** | Cuerpo de texto compacto |
| **Inter** | Cuerpo de texto, UI |

```css
/* Importar fuentes */
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500;600&display=swap');

/* Tamaños recomendados */
h1 { font-family: 'Manrope', sans-serif; font-size: 48-96px; font-weight: 700; }
h2 { font-family: 'Familjen Grotesk', sans-serif; font-size: 24-32px; font-weight: 600; }
body { font-family: 'Inter', sans-serif; font-size: 18-22px; }
code { font-family: 'JetBrains Mono', monospace; font-size: 16-18px; }
```

### Efectos Visuales

#### Glassmorphism (Firma visual de DeFindex)

```css
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  border-radius: 24px;
}
```

#### Border Radius
- Cards: `24px` - `32px`
- Botones: `16px` - `24px`
- Inputs: `8px` - `16px`

#### Transiciones

```css
.interactive {
  transition: all 200ms ease;
}

.interactive:hover {
  transform: scale(1.02);
}
```

### Ejemplo de Botón Primary

```css
.btn-primary {
  background-color: #D3FFB4;
  color: #033036;
  border: none;
  border-radius: 16px;
  padding: 12px 24px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms ease;
}

.btn-primary:hover {
  background-color: #E5FFCF;
  transform: scale(1.02);
}
```

### Ejemplo de Card

```css
.vault-card {
  background: linear-gradient(137deg, rgba(222, 201, 244, 0.1) -25%, #024852 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(211, 255, 180, 0.2);
  border-radius: 24px;
  padding: 24px;
}
```

---

## Referencias

- [DeFindex API Docs](https://api.defindex.io/docs)
- [Postman Collection](../docs/postman_collection.json)
- [Stellar Wallets Kit](https://github.com/Creit-Tech/Stellar-Wallets-Kit)
- [Stellar SDK](https://www.npmjs.com/package/@stellar/stellar-sdk)
