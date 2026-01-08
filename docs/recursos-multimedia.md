# Recursos Multimedia - Tutorial DeFindex

Guía completa de producción con estética DeFindex.

---

# GUÍA DE ESTILO VISUAL DEFINDEX

## Paleta de Colores

### Colores Principales
| Color | Hex | Uso |
|-------|-----|-----|
| **Primary (Lime)** | `#D3FFB4` | CTAs, acentos, highlights |
| **Primary Hover** | `#E5FFCF` | Estados hover |
| **Primary Dark** | `#afd395` | Bordes, variaciones |

### Fondos Oscuros
| Color | Hex | Uso |
|-------|-----|-----|
| **Dark** | `#033036` | Fondo principal |
| **Dark Cyan** | `#014751` | Fondo secundario |
| **Dark Cyan 2** | `#024852` | Cards, elementos |

### Acentos
| Color | Hex | Uso |
|-------|-----|-----|
| **Purple** | `#DEC9F4` | Gradientes, texto destacado |
| **Light Cyan** | `#D3FBFF` | Texto secundario claro |
| **Orange** | `#FC5B31` | Alertas, warnings |
| **White** | `#FFFFFF` | Texto principal |

---

## Gradientes Oficiales

```css
/* Gradiente Principal - Para textos destacados */
background: linear-gradient(137deg, #FFFFFF -20%, #DEC9F4 40%);

/* Gradiente Secundario - Headers grandes */
background: linear-gradient(91deg, #FFF -20%, #DEC9F4 70%, #024852 101.37%);

/* Gradiente Terciario - Elementos premium */
background: linear-gradient(135deg, #D3FFB4 0%, #DEC9F4 50%, #024852 100%);

/* Gradiente Purple - Fondos de cards */
background: linear-gradient(137deg, #DEC9F4 -25%, #024852 100%);

/* Gradiente Green - Iconos, elementos activos */
background: linear-gradient(137deg, #D3FFB4 7%, #024852 100%);

/* Fondo Radial Oscuro */
background: radial-gradient(circle at center, #014751 0%, #033036 100%);
```

---

## Tipografía

| Fuente | Uso |
|--------|-----|
| **Manrope** | Títulos principales, headers |
| **Familjen Grotesk** | Subtítulos, destacados |
| **Inter Tight** | Cuerpo de texto compacto |
| **Inter** | Cuerpo de texto, UI |

### Tamaños
- **Headers:** 48-96px (bold/extrabold)
- **Subtítulos:** 24-32px (semibold)
- **Cuerpo:** 18-22px (normal)
- **Código:** 16-18px (monospace)

---

## Efectos Visuales

### Glassmorphism (Firma visual de DeFindex)
```css
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.18);
box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
```

### Border Radius
- Cards: `24px` - `32px`
- Botones: `16px` - `24px`
- Inputs: `8px` - `16px`

### Transiciones
- Normal: `200ms ease`
- Hover scale: `1.02` - `1.05`

---

## Keywords para IA

Para mantener consistencia, usar estos términos en todos los prompts:

```
ESTILO: dark theme, teal and dark cyan background (#033036, #014751),
lime green accents (#D3FFB4), soft purple highlights (#DEC9F4),
glassmorphism effects, smooth rounded corners, modern fintech aesthetic,
clean minimal design, professional crypto/DeFi style
```

---

# CONTENIDO DINÁMICO

## 1. Videos Grabados (Speaker)

### VID-01: Intro Speaker
- **Usado en:** Clip 1 (0:00 - 0:20)
- **Duración:** 20 segundos
- **Descripción:** Speaker mirando a cámara
- **Script:** "¿Quieres integrar yield automático en tu wallet? En este tutorial te voy a mostrar cómo conectar tu aplicación a DeFindex usando la API REST. Todo paso a paso."
- **Setup de grabación:**
  - Fondo: Neutro oscuro o setup de programador
  - Iluminación: Key light suave, luz de relleno tenue
  - Vestimenta: Colores neutros (evitar verde lima para no conflictuar con brand)

---

## 2. Grabaciones de Pantalla (Screen Recording)

### SCR-01: Dashboard API Key
- **Usado en:** Clip 5 (1:45 - 2:30)
- **Duración:** ~15 segundos
- **Pasos a grabar:**
  1. Abrir dashboard DeFindex
  2. Navegar a Settings → API Keys
  3. Click en "Generate API Key"
  4. Copiar la key generada
- **Resolución:** 1920x1080 @ 60fps

---

### SCR-02: VS Code - Configuración Base
- **Usado en:** Clip 5 (1:45 - 2:30)
- **Duración:** ~30 segundos
- **Setup VS Code:**
  - Tema: **One Dark Pro** o **Dracula** (para match con estética oscura)
  - Font: **Fira Code** o **JetBrains Mono** con ligatures
  - Zoom: 140%
  - Ocultar sidebar y paneles para foco en código

---

### SCR-03: Postman/Terminal - Response JSON
- **Usado en:** Clip 6 (2:30 - 3:00)
- **Duración:** ~20 segundos
- **Setup Postman:**
  - Tema oscuro
  - Request GET: `https://api.defindex.io/vault/{address}?network=testnet`

---

### SCR-04: VS Code - Código Deposit/Withdraw
- **Usado en:** Clips 9-10 (4:00 - 5:45)
- **Duración:** ~60 segundos
- **Técnica:** Typing real o usar extensión para highlight de líneas

---

## 3. Animaciones / Motion Graphics

### ANIM-01: Logo DeFindex Animado
- **Usado en:** Clip 1 (0:00 - 0:20)
- **Duración:** 3-5 segundos
- **Especificaciones:**
  - Formato: MOV ProRes 4444 (con alpha)
  - Resolución: 1920x1080
  - Estilo: Partículas lime (#D3FFB4) convergiendo al logo

---

### ANIM-02: Vault + Estrategias
- **Usado en:** Clip 3 (0:45 - 1:15)
- **Duración:** 10-15 seg (loop)
- **Descripción:** Vault isométrico con robots/engranajes procesando tokens

---

### ANIM-03: Flujo de Depósito
- **Usado en:** Clip 9 (4:00 - 5:00)
- **Duración:** 15-20 seg
- **Elementos:** Usuario → API → XDR → Firma → Blockchain → Confirmación

---

### ANIM-04: Checklist Animado
- **Usado en:** Clip 12 (6:15 - 6:45)
- **Duración:** 20 segundos
- **Items (aparecen secuencialmente):**
  - ✅ Crear un vault usando la API Factory
  - ✅ Configurar roles y estrategias
  - ✅ Obtener APY y balance de usuarios
  - ✅ Realizar depósitos y retiros
  - ✅ Firmar y enviar transacciones

---

# CONTENIDO ESTÁTICO

## 4. Bloques de Código

### CODE-01: Config Base
```javascript
const API_BASE = 'https://api.defindex.io';
const VAULT_ADDRESS = 'CDIGHZMXAPBIMOAJNNH4Y7Z67DZMX4IRMHXFBFEJMXJTCMSKKYZGMEHL';
const NETWORK = 'testnet';
```

### CODE-02: Helper Function
```javascript
async function apiRequest(endpoint, body = null, method = 'GET') {
  const url = `${API_BASE}${endpoint}`;
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (body) options.body = JSON.stringify(body);
  return (await fetch(url, options)).json();
}
```

### CODE-03: Get Vault Info
```javascript
const vaultInfo = await apiRequest(
  `/vault/${VAULT_ADDRESS}?network=${NETWORK}`
);
console.log('Vault:', vaultInfo.name, vaultInfo.symbol);
```

### CODE-04: Get APY
```javascript
const apyData = await apiRequest(
  `/vault/${VAULT_ADDRESS}/apy?network=${NETWORK}`
);
console.log(`APY actual: ${apyData.apy}%`);
```

### CODE-05: Get Balance
```javascript
const balanceData = await apiRequest(
  `/vault/${VAULT_ADDRESS}/balance?from=${userAddress}&network=${NETWORK}`
);
console.log(`Balance: ${balanceData.shares} shares`);
```

### CODE-06: Deposit
```javascript
const depositResult = await apiRequest(
  `/vault/${VAULT_ADDRESS}/deposit?network=${NETWORK}`,
  { amounts: [10000000], caller: userAddress, invest: true, slippageBps: 100 },
  'POST'
);
const signedXdr = await userWallet.signTransaction(depositResult.xdr);
await apiRequest(`/send?network=${NETWORK}`, { xdr: signedXdr }, 'POST');
```

### CODE-07: Withdraw
```javascript
const withdrawResult = await apiRequest(
  `/vault/${VAULT_ADDRESS}/withdraw?network=${NETWORK}`,
  { amounts: [5000000], caller: userAddress, slippageBps: 100 },
  'POST'
);
```

### CODE-08: SDK Usage
```javascript
import { Vault, SorobanNetwork } from '@defindex/sdk';

const vault = new Vault({
  network: SorobanNetwork.TESTNET,
  contractId: VAULT_ADDRESS
});

await vault.deposit(userAddress, 100, true, sorobanContext, secretKey);
```

---

## 5. Imágenes Estáticas

### IMG-01: Tabla de Roles
- **Usado en:** Clip 4
- **Contenido:**

| Rol | ID | Descripción |
|-----|-----|-------------|
| Emergency Manager | 0 | Pausa estrategias en emergencias |
| Fee Receiver | 1 | Recibe comisiones del vault |
| Manager | 2 | Administra configuración general |
| Rebalance Manager | 3 | Rebalancea fondos entre estrategias |

---

### IMG-02: Comparación SDK vs API
- **Usado en:** Clip 11

| API REST | SDK TypeScript |
|----------|----------------|
| Más flexible | Más simple |
| Cualquier lenguaje | Solo TS/JS |
| Manejo manual de XDR | Abstrae firmas |
| HTTP requests | Métodos directos |

---

### IMG-03: QR Codes Panel
- **Usado en:** Clip 13
- **URLs:**
  - Docs: https://docs.defindex.io/
  - API: https://api.defindex.io/docs
  - Discord: [URL]

---

# CONTENIDO GENERADO CON IA

## Imágenes (Midjourney / DALL-E / Ideogram)

### AI-IMG-01: Diagrama Wallet → DeFindex → Yield
**Usado en:** Clip 2 (0:20 - 0:45)

**Prompt (Midjourney):**
```
Clean minimal tech diagram showing data flow on dark teal background (#033036). Left: glowing smartphone wallet icon with lime green accent (#D3FFB4). Center: futuristic cube hub with "DeFindex" aesthetic, soft purple glow (#DEC9F4). Right: multiple yield/growth icons (coins with upward arrows) in lime green. Connected by smooth glowing lines. Glassmorphism style cards, rounded corners, modern fintech aesthetic. No text labels. Professional crypto DeFi style. --ar 16:9 --style raw --v 6
```

**Prompt alternativo (DALL-E):**
```
Minimalist blockchain architecture diagram on dark teal background (#033036). A mobile wallet icon on the left emitting lime green (#D3FFB4) particles flowing toward a central glowing vault/cube with soft purple highlights (#DEC9F4). From the vault, multiple streams connect to yield generation icons on the right. Glassmorphism effect, smooth rounded corners, modern professional fintech design. Dark mode, clean lines, 16:9 aspect ratio.
```

---

### AI-IMG-02: Vault con Robots/Estrategias
**Usado en:** Clip 3 (0:45 - 1:15)

**Prompt (Midjourney):**
```
Isometric 3D illustration of futuristic digital vault safe on dark teal background (#033036). Transparent glassmorphism walls showing inside: multiple small friendly robots with lime green (#D3FFB4) accents working on conveyor belts, processing glowing tokens and coins. Soft purple (#DEC9F4) ambient lighting. Each robot represents a different automated strategy. Clean modern crypto fintech style, smooth rounded corners, professional DeFi aesthetic. --ar 16:9 --style raw --v 6
```

**Prompt (DALL-E):**
```
Isometric view of a futuristic transparent vault on dark background (#033036). Inside the vault: small cute robots with lime green glowing eyes (#D3FFB4) working together on assembly lines, processing digital coins. Soft purple glow (#DEC9F4) emanates from the vault. Glassmorphism effect with frosted glass panels. Modern fintech illustration style, clean lines, professional cryptocurrency aesthetic. 16:9 aspect ratio.
```

---

### AI-IMG-03: Flujo de Transacción
**Usado en:** Clip 9 (4:00 - 5:00)

**Prompt (Midjourney):**
```
Step-by-step blockchain transaction flow diagram on dark teal background (#033036). Five connected stages with lime green (#D3FFB4) connecting lines: 1) User wallet icon, 2) Cloud API icon, 3) Document/transaction icon, 4) Key/signature icon with purple glow (#DEC9F4), 5) Blockchain nodes with checkmark confirmation. Glassmorphism style cards for each step, numbered badges, smooth animations suggested by motion lines. Clean fintech UI style, professional crypto aesthetic. --ar 16:9 --style raw --v 6
```

**Prompt (DALL-E):**
```
Horizontal flow diagram showing 5 steps of a blockchain transaction on dark background (#033036). Step 1: Wallet icon. Step 2: API cloud. Step 3: Document. Step 4: Signature key with purple glow (#DEC9F4). Step 5: Blockchain confirmation checkmark. All connected by lime green (#D3FFB4) flowing lines. Each step in a glassmorphism card with rounded corners. Modern fintech infographic style. 16:9 aspect ratio.
```

---

### AI-IMG-04: Tabla de Roles (Estilizada)
**Usado en:** Clip 4 (1:15 - 1:45)

**Prompt (Midjourney):**
```
Modern infographic showing 4 role cards on dark teal background (#033036). Each card has glassmorphism effect with rounded corners: 1) Emergency Manager - shield icon with orange accent (#FC5B31), 2) Fee Receiver - coins icon with lime green (#D3FFB4), 3) Manager - gear icon with purple (#DEC9F4), 4) Rebalance Manager - scales icon with light cyan (#D3FBFF). Cards arranged in 2x2 grid, professional crypto fintech dashboard style. --ar 16:9 --style raw --v 6
```

**Prompt (DALL-E):**
```
Four role cards arranged in a grid on dark teal background (#033036). Each card has glassmorphism frosted glass effect: 1) Shield icon for Emergency Manager, 2) Coins icon for Fee Receiver with lime green glow (#D3FFB4), 3) Gear icon for Manager, 4) Balance scales for Rebalance Manager with purple accent (#DEC9F4). Modern fintech dashboard design, rounded corners, clean professional style. 16:9 aspect ratio.
```

---

### AI-IMG-05: Comparación SDK vs API
**Usado en:** Clip 11 (5:45 - 6:15)

**Prompt (Midjourney):**
```
Split comparison infographic on dark teal background (#033036). Left half "REST API": HTTP request icons, flexibility symbols, code brackets, colored in lime green (#D3FFB4). Right half "TypeScript SDK": package box icon, simplicity symbols, TypeScript logo, colored in soft purple (#DEC9F4). VS divider in center with glassmorphism effect. Each side shows 3-4 bullet points as icons. Clean developer-focused design, modern fintech style. --ar 16:9 --style raw --v 6
```

**Prompt (DALL-E):**
```
Side-by-side comparison graphic on dark background (#033036). Left side labeled "API" with lime green (#D3FFB4) theme showing HTTP request icons and flexibility symbols. Right side labeled "SDK" with purple (#DEC9F4) theme showing package and simplicity icons. Center divider with "VS" badge. Glassmorphism cards with rounded corners, modern developer-focused infographic style. 16:9 aspect ratio.
```

---

### AI-IMG-06: Wallet UI Mockup - APY
**Usado en:** Clip 7 (3:00 - 3:30)

**Prompt (Midjourney):**
```
Mobile app UI mockup screenshot: crypto wallet interface on dark teal background (#033036). Main card showing "DeFindex Vault" with large "12.5% APY" in lime green (#D3FFB4). Glassmorphism card effect with rounded corners. Two buttons below: "Deposit" (lime green filled) and "Withdraw" (outlined). Soft purple (#DEC9F4) accent on vault icon. Modern fintech mobile app design, iPhone frame optional. --ar 9:16 --style raw --v 6
```

**Prompt (DALL-E):**
```
Mobile cryptocurrency wallet app screen on dark background (#033036). Featured card showing a vault icon with "12.5% APY" displayed prominently in lime green (#D3FFB4). Below the APY: deposit and withdraw buttons. Glassmorphism frosted glass card design with rounded corners. Purple accents (#DEC9F4) on icons. Clean modern fintech UI design. 9:16 aspect ratio for mobile screenshot.
```

---

### AI-IMG-07: Wallet UI Mockup - Balance
**Usado en:** Clip 8 (3:30 - 4:00)

**Prompt (Midjourney):**
```
Mobile app UI mockup: crypto wallet balance screen on dark teal background (#033036). Large balance display "1,000 USDC" in white. Smaller text "985.5 vault shares" in light cyan (#D3FBFF). Estimated USD value below with lime green (#D3FFB4) positive indicator. Transaction history preview at bottom. Glassmorphism cards, rounded corners, modern fintech mobile app design. --ar 9:16 --style raw --v 6
```

**Prompt (DALL-E):**
```
Mobile wallet app balance screen on dark background (#033036). Main display showing "1,000 USDC" balance in white text. Below: "985.5 shares" in light cyan (#D3FBFF). Green upward arrow with percentage gain in lime (#D3FFB4). Transaction history section at bottom with recent deposits/withdrawals. Glassmorphism UI design, rounded corners. 9:16 mobile aspect ratio.
```

---

## Videos/Animaciones (Runway / Pika / Kling)

### AI-VID-01: Logo Animation
**Usado en:** Clip 1

**Prompt (Runway Gen-3):**
```
Animate logo reveal on dark teal background (#033036): Lime green (#D3FFB4) particles of light converge from edges of frame toward center, forming the DeFindex logo. Subtle purple (#DEC9F4) glow pulse effect after logo forms. Camera slowly pushes in. Smooth 3-4 second animation. Professional tech company intro style, clean minimal aesthetic.
```

**Prompt (Pika):**
```
Logo animation: scattered glowing lime green particles (#D3FFB4) on dark background (#033036) smoothly flowing and assembling into a central logo shape. Soft purple glow (#DEC9F4) emanates once formed. Elegant, minimal, professional fintech style. 3 seconds.
```

---

### AI-VID-02: Vault Working Animation
**Usado en:** Clip 3

**Prompt (Runway Gen-3):**
```
Animate isometric vault on dark teal background (#033036): Inside transparent vault, small robots with lime green (#D3FFB4) accents move along conveyor belts. They pick up glowing tokens, process them, and deposit results. Mechanical movements, subtle particle effects. Smooth camera slowly orbits around vault. Purple (#DEC9F4) ambient lighting pulses gently. Loop-friendly, 8-10 seconds. Modern crypto fintech style.
```

**Prompt (Kling):**
```
Isometric view of glass vault on dark background. Inside: cute robots working on assembly line, processing glowing coins. Robots have lime green eyes (#D3FFB4), vault has purple glow (#DEC9F4). Smooth mechanical movements, particles flowing. Camera orbits slowly. 10 second seamless loop. Clean fintech animation style.
```

---

### AI-VID-03: Transaction Flow Animation
**Usado en:** Clip 9

**Prompt (Runway Gen-3):**
```
Animate step-by-step blockchain transaction on dark teal background (#033036): Glowing lime green (#D3FFB4) data packet starts at wallet icon, travels along smooth path to API cloud, transforms into document icon, receives purple (#DEC9F4) signature glow from key icon, travels to blockchain node network, final checkmark confirmation appears with particle burst. Sequential reveal, 12-15 seconds total. Clean fintech motion graphics style.
```

**Prompt (Pika):**
```
Transaction flow animation on dark background: glowing green orb (#D3FFB4) travels from left (wallet) through center stages (cloud, document, key with purple glow #DEC9F4) to right (blockchain nodes). Each stage lights up as orb passes. Ends with checkmark confirmation. Smooth flowing motion. 15 seconds. Professional crypto style.
```

---

### AI-VID-04: Checklist Reveal Animation
**Usado en:** Clip 12

**Prompt (Runway Gen-3):**
```
Animate checklist on dark teal background (#033036): 5 glassmorphism cards with text appear one by one from left. Each card slides in smoothly, then a lime green (#D3FFB4) checkmark animates drawing itself next to each item. Subtle purple (#DEC9F4) glow on hover/completion. Staggered timing, professional presentation style. 15-20 seconds total. Clean fintech aesthetic with rounded corners.
```

**Prompt (Pika):**
```
Checklist animation: 5 items on dark background appear sequentially. Each line slides in from left, followed by animated green checkmark (#D3FFB4) that draws itself. Subtle glow effect on completion. Professional, minimal style. 15 seconds. Modern fintech presentation.
```

---

# RESUMEN Y CHECKLIST

## Assets por Categoría

| Categoría | Cantidad | Método |
|-----------|----------|--------|
| Videos Speaker | 1 | Grabación propia |
| Screen Recordings | 4 | Grabación propia |
| Animaciones | 4 | IA + Edición |
| Bloques de Código | 8 | Preparados arriba |
| Diagramas/Imágenes | 7 | IA (prompts arriba) |
| QR Codes | 3 | Generador online |

---

## Checklist de Producción

### PRE-PRODUCCIÓN
- [x] Generar imágenes con IA (7 prompts)
- [x] Revisar y ajustar colores si es necesario
- [ ] Crear QR codes con URLs finales
- [ ] Preparar archivos de código con syntax highlighting
- [x] Setup de grabación (cámara, mic, iluminación)
- [x] Configurar VS Code con tema oscuro

### GRABACIÓN
- [ ] Grabar speaker intro (VID-01)
- [ ] Grabar SCR-01: Dashboard API key
- [ ] Grabar SCR-02: VS Code config
- [ ] Grabar SCR-03: Postman response
- [ ] Grabar SCR-04: Código deposit/withdraw

### POST-PRODUCCIÓN
- [x] Generar/editar animaciones con IA
- [ ] Ensamblar timeline en editor
- [ ] Agregar overlays de código
- [ ] **CENSURAR información sensible** (ver sección abajo)
- [ ] Aplicar color grading (match con paleta DeFindex)
- [ ] Agregar música de fondo (lo-fi tech)
- [ ] Agregar SFX sutiles
- [ ] Export final 1080p @ 30fps

---

## Seguridad: Censura de Información Sensible

**IMPORTANTE:** Antes de publicar cualquier video o screenshot, verificar y censurar:

### Datos a censurar SIEMPRE

| Tipo | Ejemplo | Método de censura |
|------|---------|-------------------|
| **API Keys** | `sk_live_xxx...`, `Bearer xxx...` | Blur + reemplazar con `***` |
| **Secret Keys Stellar** | `SXXXX...` (empieza con S) | Blur completo |
| **Contraseñas** | Campos de password | Blur + asteriscos |
| **Emails personales** | `usuario@gmail.com` | Usar email de ejemplo |
| **Tokens JWT** | `eyJhbG...` | Truncar o blur |
| **Variables de entorno** | `.env` con secrets | Usar valores placeholder |
| **Direcciones con fondos reales** | Wallets con balance | Usar testnet o cuentas demo |

### Valores seguros para usar en demos

```bash
# Usar estos valores placeholder en lugar de reales
API_KEY="your_api_key_here"
SECRET_KEY="SXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
PASSWORD="********"
EMAIL="demo@example.com"
JWT_TOKEN="eyJ...REDACTED..."
```

### Checklist de revisión pre-publicación

- [ ] Revisar frame por frame las grabaciones de pantalla
- [ ] Verificar que no aparezcan API keys en Postman/terminal
- [ ] Confirmar que `.env` files muestran placeholders
- [ ] Verificar que las direcciones Stellar son de testnet o sin fondos
- [ ] Revisar que no aparezcan emails/nombres reales
- [ ] Comprobar que el historial del navegador no muestre URLs sensibles
- [ ] Verificar que no aparezcan notificaciones con info privada

### Técnicas de censura en edición

```
1. BLUR GAUSSIANO
   - Radio: 15-25px
   - Aplicar tracking si el elemento se mueve

2. OVERLAY SÓLIDO
   - Color: #033036 (match con fondo DeFindex)
   - Agregar texto: "API_KEY_HIDDEN" o similar

3. REEMPLAZO EN POST
   - Grabar con valores reales
   - Reemplazar en edición con texto overlay
   - Usar fuente monospace para match

4. ZOOM + CROP
   - Hacer zoom para excluir áreas sensibles
   - Recortar partes del frame
```

### Áreas de riesgo en las grabaciones

| Grabación | Riesgo | Acción |
|-----------|--------|--------|
| SCR-01: Dashboard API key | **ALTO** - API key visible | Blur antes de copiar o usar key expirada |
| SCR-02: VS Code config | MEDIO - `.env` puede aparecer | Usar valores placeholder |
| SCR-03: Postman response | MEDIO - Headers con auth | Verificar headers no visibles |
| SCR-04: Código | BAJO - Solo código ejemplo | Verificar no hay secrets hardcodeados |

---

## Recursos de Color Rápido

Para copiar y pegar en herramientas de diseño:

```
Primary Lime:    #D3FFB4
Dark Background: #033036
Dark Cyan:       #014751
Purple Accent:   #DEC9F4
Light Cyan:      #D3FBFF
Orange Alert:    #FC5B31
White Text:      #FFFFFF
```
