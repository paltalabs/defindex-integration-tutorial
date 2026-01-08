# CLI con cURL + Bash

Demo de integración de DeFindex usando bash y cURL. Ideal para scripts de automatización o entornos sin Node.js.

## Requisitos

- bash
- curl
- jq (parser JSON)
- bc (calculadora)

## Instalación

```bash
# Instalar jq (si no lo tienes)
# macOS:
brew install jq

# Ubuntu/Debian:
sudo apt install jq

# Hacer el script ejecutable
chmod +x defindex.sh
```

## Configuración

Exporta las variables de entorno antes de ejecutar:

```bash
export API_KEY="sk_tu_api_key"
export USER_ADDRESS="GXXX..."
export VAULT_ADDRESS="CXXX..."  # Opcional, tiene default
export NETWORK="testnet"         # Opcional, default: testnet
```

## Uso

```bash
# Ver ayuda
./defindex.sh --help

# Información del vault
./defindex.sh vault-info
./defindex.sh vault-info --raw  # Con JSON completo

# Balance del usuario
./defindex.sh balance
./defindex.sh balance GXXX...

# Depositar
./defindex.sh deposit 10
./defindex.sh deposit 5 --invest

# Retirar
./defindex.sh withdraw 10

# Enviar transacción firmada
./defindex.sh send "AAAAAgAAAA..."
./defindex.sh send /tmp/signed_xdr.txt
```

## Estructura del script

El archivo `defindex.sh` está organizado en secciones para facilitar el aprendizaje:

```
╔═══════════════════════════════════════════╗
║  SECCIÓN 1: CONFIGURACIÓN                 ║
║  Variables de entorno y constantes        ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 2: COLORES                       ║
║  Códigos ANSI para output                 ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 3: FUNCIONES HELPER              ║
║  Conversiones y validaciones              ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 4: CLIENTE API                   ║
║  api_get() y api_post() con cURL          ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 5: COMANDOS                      ║
║  vault-info, balance, deposit, etc.       ║
╠═══════════════════════════════════════════╣
║  SECCIÓN 6: CLI                           ║
║  Punto de entrada                         ║
╚═══════════════════════════════════════════╝
```

## Notas importantes

1. **Autenticación**: Todos los endpoints requieren `Authorization: Bearer <API_KEY>`
2. **Montos**: En stroops (7 decimales). `1 token = 10,000,000 stroops`
3. **dfTokens**: La API usa `dfTokens`, no `shares`
4. **Arrays**: `totalManagedFunds` y `underlyingBalance` son arrays

## Flujo de transacciones

```
1. Generar XDR (deposit o withdraw)
         ↓
2. Copiar el XDR sin firmar
         ↓
3. Firmarlo en Stellar Laboratory
   https://laboratory.stellar.org
         ↓
4. Enviar XDR firmado
   ./defindex.sh send <xdr>
         ↓
5. Ver transacción en explorer
```

## Referencias

- [DeFindex API Docs](https://api.defindex.io/docs)
- [Stellar Laboratory](https://laboratory.stellar.org)
- [Notas de Desarrollo](../docs/notas-desarrollo.md)
