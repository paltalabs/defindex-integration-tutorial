# Backend Node.js + API Fetch

Demo de integración de DeFindex en un entorno Node.js usando fetch nativo.

## Stack

- **Node.js 18+** - Runtime con fetch nativo
- **TypeScript** - Tipado estático
- **dotenv** - Variables de entorno

## Instalación

```bash
# Instalar dependencias
pnpm install

# Copiar configuración
cp .env.example .env

# Editar .env con tus valores
```

## Uso

```bash
# Ver ayuda
pnpm start --help

# Información del vault
pnpm start vault-info

# Balance del usuario
pnpm start balance
pnpm start balance GXXX...

# Depositar
pnpm start deposit 10
pnpm start deposit 5 --invest

# Retirar
pnpm start withdraw 10

# Enviar transacción firmada
pnpm start send "AAAAAgAAAA..."
```

## Estructura del archivo

El archivo `src/index.ts` está organizado en secciones para facilitar el aprendizaje:

```
╔═══════════════════════════════════════════╗
║  SECCIÓN 1: CONFIGURACIÓN                 ║
║  Variables de entorno y constantes        ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 2: TIPOS DE DATOS                ║
║  Interfaces TypeScript                    ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 3: FUNCIONES HELPER              ║
║  Conversiones y utilidades                ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 4: CLIENTE API                   ║
║  Peticiones HTTP con fetch                ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 5: MÉTODOS DE INTERACCIÓN        ║
║  getVaultInfo, getUserBalance, etc.       ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 6: MOSTRAR RESULTADOS            ║
║  Formateo de salida                       ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 7: CLI                           ║
║  Punto de entrada                         ║
╚═══════════════════════════════════════════╝
```

## Configuración (.env)

```env
API_URL=https://api.defindex.io
API_KEY=sk_xxx...           # REQUERIDO
NETWORK=testnet
VAULT_ADDRESS=CXXX...
USER_ADDRESS=GXXX...
```

## Notas importantes

1. **Autenticación**: Todos los endpoints requieren `Authorization: Bearer <API_KEY>`
2. **Montos**: En stroops (7 decimales). `1 token = 10,000,000 stroops`
3. **dfTokens**: La API usa `dfTokens`, no `shares`
4. **Arrays**: `totalManagedFunds` y `underlyingBalance` son arrays

## Referencias

- [DeFindex API Docs](https://api.defindex.io/docs)
- [Notas de Desarrollo](../docs/notas-desarrollo.md)
