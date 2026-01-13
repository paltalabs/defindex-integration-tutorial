# Tutorial: Integración DeFindex para Wallets

## Video Principal (YouTube - ~6:45 minutos)

---

## PARTE 1: INTRODUCCIÓN

### CLIP 1: INTRO (0:00 - 0:20) — *20 seg*

**[VISUAL: Speaker en pantalla o logo DeFindex animado]**

> "¿Quieres generar un retorno automático para los usuarios en tu wallet? En este tutorial te voy a mostrar cómo conectar tu aplicación a DeFindex usando la API. Todo paso a paso."

---

### CLIP 2: PROBLEMA Y SOLUCIÓN (0:20 - 0:45) — *25 seg*

**[VISUAL: Diagrama de Wallet -> DeFindex -> Yield]**

> "Primero vamos a entender los componentes de la situación: 
DeFindex es una serie de smart contracts smart contracts, que son programas de código abierto que se ejecutan automaticamente bajo ciertas condiciones; Stellar que te permite generar ganancias a través de distintos protocolos DeFi además, es una solución descentralizada por lo que nadie puede interferir en su operación de manera directa esto quiere decir que en todo momento sabremos que es lo que se hizo y como se hizo, por lo que la transparencia y seguridad están garantizadas." 

**[VISUAL: Animación de Vault con estrategias/robots]**
> "Imagina una caja fuerte, transparente (vault) donde tus usuarios depositan sus tokens. Ahora imagina que dentro de esa caja hay múltiples robots que trabajan con estos tokens para generar más tokens (estrategias). DeFindex facilita todo esto, gestionando los depósitos, las estrategias y distribuyendo las ganancias y comisiones de manera rápida y segura."

**[VISUAL: Tabla de roles]**

> "Cada vault tiene 4 roles importantes para gestionar la seguridad y administración:"

| Rol | ID | Descripción |
|-----|-----|-------------|
| Emergency Manager | 0 | Puede pausar estrategias en emergencias |
| Fee Receiver | 1 | Recibe las comisiones del vault |
| Manager | 2 | Administra configuración general |
| Rebalance Manager | 3 | Puede rebalancear fondos entre estrategias |

> "Puedes asignar la misma address a todos los roles o diferentes según tu arquitectura."

>"Todo esto suena genial, pero la complejidad técnica de interactuar con la blockchain puede ser un obstáculo a menudo. Es aquí donde entra DeFindex: simplifica la integración y gestión de vaults y estrategias para generar yield en tu wallet. Además contamos con una API para facilitar aún más la integración. También puedes usar nuestro SDK de TypeScript si prefieres abstraer la complejidad de las transacciones XDR y firmas pero eso lo revisaremos al final del video."



## PARTE 2: USO DE LA API DE DEFINDEX

### CLIP 3: CONFIGURACIÓN INICIAL + API KEY — *45 seg*

**[VISUAL: VS Code con código + Dashboard para API key]**

> "Ahora que entendemos que es DeFindex, antes de poder interactuar con el vault, necesitremos definir tres cosas importantes:
- la red donde queremos operar (testnet o mainnet), **[añadir nota en pantalla de que testnet es para pruebas y mainnet para producción]**
- La dirección del vault con el que queremos interactuar,|
- y una API key para autenticar nuestras requests.
Puedes obtener tu API key creando una cuenta en la UI de DeFindexAPI: https://api.defindex.io/register
Una vez dentro, te registras con tus datos, inicias sesión y desde aquí podrás gestionar tu API key ya sea generando una nueva, copiando la existente o revocándola si es necesario.
Es importante mantener esta key segura y no compartirla públicamente, ya que todos los requests a la API requieren autenticación."
"

**[VISUAL: Muestra cómo obtener la API key desde el dashboard]**




Una vez que tengas tu API key, vamos a proceder a revisar los endpoints principales de la API y cómo usarlos en tu app.

Ya hemos preparado una colección de Postman con todos los endpoints que vamos a ver hoy. El link está en la descripción.

**[VISUAL: Video de inspección de colección de postman]**
<!-- PRODUCCIÓN: Revisión rápida de los endpoints a usar en el proyecto, aquí mostramos y describimos el endpoint de vault info, balance, deposit, withdraw y send. -->

Ahora veamos cómo quedaría esto en una aplicación real.

<!-- PRODUCCIÓN: Abrimos VS Code y mostramos el proyecto de demo que hemos preparado. Explicamos brevemente la estructura del proyecto y dónde se encuentran las variables de entorno (API key, vault address, network). Luego mostramos y explicamos la UI y de donde obtenemos los datos del usuario (address, montos a depositar/retirar). Luego mostramos el flujo de una transacción completa (depósito y retiro). -->


## PARTE 3: CÓMO FUNCIONA EL CÓDIGO DE LA DEMO

### CLIP 4: ESTRUCTURA GENERAL — *30 seg*

**[VISUAL: VS Code mostrando App.tsx con secciones colapsadas]**

> "Ahora veamos cómo está estructurado el código de nuestra demo. El archivo principal `App.tsx` tiene 7 secciones bien organizadas que te servirán como referencia para tu propia implementación."

<!-- PRODUCCIÓN: Mostramos el archivo App.tsx en VS Code, navegando rápidamente por las secciones: -->
- Sección 1: Configuración (variables de entorno)
- Sección 2: Tipos de datos (interfaces TypeScript)
- Sección 3: Funciones helper (conversiones stroops/tokens)
- Sección 4: Cliente API ← **énfasis**
- Sección 5: Wallet Connection (Stellar Wallets Kit)
- Sección 6: Métodos de interacción ← **énfasis**
- Sección 7: Componente React

---

### CLIP 5: CLIENTE API (Sección 4) — *45 seg*

**[VISUAL: VS Code mostrando funciones apiGet y apiPost]**

> "La parte más importante para la integración es el cliente API. Básicamente son dos funciones: una para peticiones GET y otra para POST. Ambas incluyen el header de autenticación con nuestra API key."

```typescript
// Petición GET con autenticación
async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${CONFIG.apiUrl}${endpoint}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
  });
  return response.json();
}

// Petición POST con autenticación
async function apiPost<T>(endpoint: string, body: object): Promise<T> {
  const response = await fetch(`${CONFIG.apiUrl}${endpoint}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${CONFIG.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  return response.json();
}
```

> "Con estas dos funciones base ya puedes interactuar con cualquier endpoint de la API. Lo importante es que el header `Authorization` esté presente en todas las peticiones."

---

### CLIP 6: MÉTODOS DE INTERACCIÓN (Sección 6) — *60 seg*

**[VISUAL: VS Code mostrando funciones getVaultInfo, getUserBalance, generateDepositXdr]**

> "En la sección 6 tenemos los métodos que realmente interactúan con DeFindex. Son funciones simples que llaman a nuestro cliente API con los endpoints correctos."

```typescript
// Obtener información del vault
async function getVaultInfo(): Promise<VaultInfo> {
  return apiGet(`/vault/${CONFIG.vaultAddress}?network=${CONFIG.network}`);
}

// Obtener balance del usuario
async function getUserBalance(userAddress: string): Promise<UserBalance> {
  return apiGet(`/vault/${CONFIG.vaultAddress}/balance?from=${userAddress}&network=${CONFIG.network}`);
}

// Generar XDR para depósito
async function generateDepositXdr(amount: number, caller: string): Promise<string> {
  const response = await apiPost(`/vault/${CONFIG.vaultAddress}/deposit?network=${CONFIG.network}`, {
    amounts: [toStroops(amount)],  // Convertimos tokens a stroops
    caller,
    invest: false,
    slippageBps: 100,
  });
  return response.xdr;
}
```

> "Un detalle importante: los montos en la API se manejan en stroops, no en tokens. Un token equivale a 10 millones de stroops, así que siempre hay que hacer esa conversión antes de enviar la petición."

<!-- PRODUCCIÓN: Mostramos la función `toStroops` que multiplica por 10,000,000 -->

---

### CLIP 7: INFO DEL VAULT + APY + TVL — *45 seg*

**[VISUAL: Postman mostrando respuesta JSON del endpoint /vault]**

> "Ahora que ya vimos la estructura del código, veamos qué información podemos obtener del vault. Con una sola llamada al endpoint `/vault` obtenemos todo lo que necesitamos: el nombre, símbolo, APY actual y el TVL."

<!-- PRODUCCIÓN: Ejecutamos la petición GET en Postman y mostramos la respuesta JSON -->

```typescript
// La respuesta incluye toda la información del vault
const vaultInfo = await getVaultInfo();

console.log('Nombre:', vaultInfo.name);
console.log('APY:', vaultInfo.apy + '%');
console.log('TVL:', toTokens(vaultInfo.totalManagedFunds[0].total_amount));
```

> "Un detalle a tener en cuenta: el campo `totalManagedFunds` es un array porque un vault puede manejar múltiples tokens. En este caso solo tenemos uno, así que accedemos al primer elemento. Y recuerda que los montos vienen en stroops, por eso usamos nuestra función `toTokens` para convertirlos."

---

### CLIP 8: OBTENER BALANCE DEL USUARIO — *30 seg*

**[VISUAL: Demo UI mostrando sección de balance]**

> "Una vez que el usuario conecta su wallet, lo primero que querrá ver es cuánto tiene depositado en el vault. Para esto consultamos el endpoint de balance pasando la dirección del usuario."

<!-- PRODUCCIÓN: Mostramos la UI del demo con el balance del usuario conectado -->

```typescript
// Obtenemos el balance pasando la dirección del usuario
const balance = await getUserBalance(walletAddress);

// dfTokens son las "shares" del usuario en el vault
console.log('Shares (dfTokens):', toTokens(balance.dfTokens));

// underlyingBalance es el valor real en tokens
console.log('Balance:', toTokens(balance.underlyingBalance[0]));
```

> "La respuesta nos da dos valores importantes: los `dfTokens` que representan la participación del usuario en el vault, y el `underlyingBalance` que es el valor real en tokens que puede retirar. Igual que antes, `underlyingBalance` es un array porque el vault podría manejar múltiples tokens."

---

### CLIP 9: DEPOSITAR — *60 seg*

**[VISUAL: Demo UI mostrando formulario de depósito + flujo completo]**

> "Ahora viene la parte más interesante: realizar un depósito. El flujo tiene 3 pasos bien definidos que vas a ver en prácticamente cualquier integración con blockchain."

<!-- PRODUCCIÓN: Grabación del flujo completo de depósito en la UI del demo -->

**Paso 1: Generar la transacción (XDR)**

> "Primero llamamos al endpoint de depósito con el monto y la dirección del usuario. La API nos devuelve un XDR, que es básicamente la transacción lista para firmar."

```typescript
// Generamos el XDR de la transacción
const xdr = await generateDepositXdr(amount, walletAddress, investOnDeposit);
```

**Paso 2: Firmar con la wallet del usuario**

> "El segundo paso es que el usuario firme la transacción con su wallet. Esto es lo que hace que DeFindex sea seguro: nosotros nunca tenemos acceso a las llaves privadas del usuario."

```typescript
// El usuario firma con Freighter, Albedo u otra wallet compatible
const { signedTxXdr } = await kit.signTransaction(xdr, {
  address: walletAddress,
  networkPassphrase: 'Test SDF Network ; September 2015',
});
```

**Paso 3: Enviar la transacción firmada**

> "Finalmente enviamos la transacción firmada al endpoint `/send` y esperamos la confirmación."

```typescript
// Enviamos la transacción firmada a la red
const result = await sendTransaction(signedTxXdr);
console.log('Depósito exitoso! Hash:', result.txHash);
```

> "Un detalle sobre el parámetro `invest`: si lo pones en `true`, los fondos se invierten automáticamente en las estrategias del vault. Si lo dejas en `false`, quedan idle esperando a ser invertidos por el rebalance manager."

---

### CLIP 10: RETIRAR — *45 seg*

**[VISUAL: Demo UI mostrando formulario de retiro + flujo completo]**

> "Para retirar fondos del vault, la API ofrece dos opciones dependiendo de lo que el usuario necesite."

<!-- PRODUCCIÓN: Grabación del flujo completo de retiro en la UI del demo -->

**Opción 1: Retirar por monto específico**

> "La primera opción es cuando el usuario quiere retirar una cantidad específica de tokens. Por ejemplo, si quiere retirar exactamente 5 tokens, usamos el endpoint `/withdraw`."

```typescript
// Retiro por monto: "quiero retirar 5 tokens"
const xdr = await generateWithdrawXdr(5, walletAddress);
```

**Opción 2: Retirar todo el balance**

> "La segunda opción es cuando el usuario quiere retirar todo su balance. En ese caso usamos el endpoint `/withdraw-shares` pasando todos sus dfTokens."

```typescript
// Retiro por shares: "quiero retirar todo"
// Usamos el endpoint /withdraw-shares con todos los dfTokens del usuario
const response = await apiPost(`/vault/${vaultAddress}/withdraw-shares`, {
  shares: userBalance.dfTokens,  // Quemamos todos los shares
  caller: walletAddress,
  slippageBps: 100,
});
```

> "El resto del flujo es idéntico al depósito: firmamos con la wallet del usuario y enviamos la transacción. En nuestra demo usamos la opción por monto porque es la más común, pero ambas funcionan de la misma manera."

---

## PARTE 4: ALTERNATIVAS

### CLIP 11: MENCIÓN SDK — *15 seg*

**[VISUAL: Imagen comparativa API vs SDK]**

> "Como mencionamos al inicio, también puedes usar el SDK de TypeScript si prefieres una abstracción más alta. Lo encuentras en npm como `@defindex/sdk`. El link está en la descripción junto con el resto de recursos."

---
<!-- Agregar captura de NPM en post produccion -->

## PARTE 5: CIERRE

### CLIP 12: RESUMEN — *30 seg*

**[VISUAL: Checklist animado con los 5 puntos]**

> "Con esto ya cubrimos todo lo necesario para integrar DeFindex en tu wallet. Hagamos un repaso rápido de lo que vimos:"

- ✅ Cómo funciona DeFindex: vaults, estrategias y roles
- ✅ Configuración de la API key y variables de entorno
- ✅ Estructura del código de integración
- ✅ Obtener información del vault y balance de usuarios
- ✅ Realizar depósitos y retiros con el flujo de firma

> "Todo el código que vimos está disponible en el repositorio del demo que dejamos en la descripción."

---

### CLIP 13: CTA — *30 seg*

**[VISUAL: QR codes + redes sociales]**

> "Y eso es todo por hoy. Ahora tienes las herramientas para ofrecer rendimientos DeFi a los usuarios de tu wallet de manera segura y transparente."

> "Te dejo todos los recursos en la descripción:"

- 📚 Documentación: docs.defindex.io
- 🔧 API Docs: api.defindex.io/docs
- 📦 Postman Collection
- 💻 Código del demo

> "Si tienes dudas o quieres compartir lo que estás construyendo, únete a nuestro Discord. El equipo y la comunidad siempre están disponibles para ayudar. También síguenos en Twitter para enterarte de nuevas estrategias y actualizaciones. Todos los links están abajo. ¡Ahora sí, a buildear!"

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
| Parte 1: Introducción | Clips 1-2 | ~1 min 30 seg |
| Parte 2: Uso de la API | Clip 3 | 45 seg |
| Parte 3: Código del Demo | Clips 4-6 | 2 min 15 seg |
| Parte 3 (cont): Endpoints | Clips 7-10 | 3 min |
| Parte 4: Alternativas | Clip 11 | 15 seg |
| Parte 5: Cierre | Clips 12-13 | 1 min |
| **TOTAL** | **13 clips** | **~8:45 minutos** |

---

## Tabla de Recursos Multimedia para Montaje

| Clip | Sección | Duración | Recursos Visuales |
|------|---------|----------|-------------------|
| 1 | Intro | 20 seg | Speaker / Logo DeFindex animado |
| 2 | Problema y Solución | 25 seg | Diagrama: Wallet → DeFindex → Yield + Animación Vault |
| 3 | Config + API Key | 45 seg | Grabación: Dashboard API key (existente) + Postman collection |
| 4 | Estructura código | 30 seg | Grabación: VS Code navegando secciones de App.tsx |
| 5 | Cliente API | 45 seg | Grabación: VS Code mostrando funciones apiGet/apiPost |
| 6 | Métodos interacción | 60 seg | Grabación: VS Code mostrando funciones de interacción |
| 7 | Info Vault + APY + TVL | 45 seg | Grabación: Postman ejecutando GET /vault |
| 8 | Balance Usuario | 30 seg | Grabación: Demo UI mostrando balance |
| 9 | Depositar | 60 seg | Grabación: Demo UI flujo completo de depósito |
| 10 | Retirar | 45 seg | Grabación: Demo UI flujo completo de retiro |
| 11 | Mención SDK | 15 seg | Imagen comparativa API vs SDK |
| 12 | Resumen | 30 seg | Checklist animado con 5 puntos |
| 13 | CTA | 30 seg | QR codes + Redes sociales |

---

## Assets a Crear/Obtener

### Existentes ✅
| # | Asset | Archivo | Usado en |
|---|-------|---------|----------|
| 1 | Logo DeFindex | `assets/img/defindex.svg` | Clip 1 |
| 2 | Diagrama Wallet → Yield | `assets/img/01_wallet-protocol-yield.png` | Clip 2 |
| 3 | Animación Vault | `assets/vid/02_vault-futurista.mp4` | Clip 2 |
| 4 | Tabla de roles | `assets/img/02_roles-table.png` | Clip 2 |
| 5 | Grabación API Key | `assets/vid/Grabación...4.11.12.mov` | Clip 3 |
| 6 | Comparativo SDK vs API | `assets/img/06_api-sdk.png` | Clip 11 |
| 7 | QR codes | `assets/img/qr_codes_defindex/` | Clip 13 |

### Por Grabar 🎥
| # | Asset | Tipo | Usado en |
|---|-------|------|----------|
| 1 | Inspección colección Postman | Screen Recording | Clip 3 |
| 2 | VS Code: navegación secciones App.tsx | Screen Recording | Clip 4 |
| 3 | VS Code: funciones apiGet/apiPost | Screen Recording | Clip 5 |
| 4 | VS Code: métodos de interacción | Screen Recording | Clip 6 |
| 5 | Postman: ejecutar GET /vault | Screen Recording | Clip 7 |
| 6 | Demo UI: balance de usuario | Screen Recording | Clip 8 |
| 7 | Demo UI: flujo depósito completo | Screen Recording | Clip 9 |
| 8 | Demo UI: flujo retiro completo | Screen Recording | Clip 10 |

### Por Crear 🎨
| # | Asset | Tipo | Usado en |
|---|-------|------|----------|
| 1 | Checklist animado (5 puntos) | Motion Graphics | Clip 12 |
