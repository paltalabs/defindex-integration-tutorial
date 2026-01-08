#!/bin/bash
# ╔═══════════════════════════════════════════════════════════════════════════╗
# ║                                                                           ║
# ║   DeFindex Integration Demo - CLI con cURL                                ║
# ║                                                                           ║
# ║   Este script demuestra cómo integrar DeFindex usando cURL y bash.        ║
# ║   Ideal para scripts de automatización o entornos sin Node.js.            ║
# ║                                                                           ║
# ║   Uso:                                                                    ║
# ║     ./defindex.sh vault-info                                              ║
# ║     ./defindex.sh balance [address]                                       ║
# ║     ./defindex.sh deposit <amount> [--invest]                             ║
# ║     ./defindex.sh withdraw <amount>                                       ║
# ║     ./defindex.sh send <xdr>                                              ║
# ║                                                                           ║
# ╚═══════════════════════════════════════════════════════════════════════════╝

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 1: CONFIGURACIÓN
#
# Variables necesarias para conectar con la API de DeFindex.
# Puedes modificar estos valores o cargarlos desde variables de entorno.
# ═══════════════════════════════════════════════════════════════════════════

# URL base de la API de DeFindex
API_URL="${API_URL:-https://api.defindex.io}"

# API Key para autenticación (REQUERIDA en todos los endpoints)
API_KEY="${API_KEY:-sk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx}"

# Red: 'testnet' o 'mainnet'
NETWORK="${NETWORK:-testnet}"

# Dirección del vault con el que interactuar
VAULT_ADDRESS="${VAULT_ADDRESS:-CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6}"

# Dirección Stellar del usuario
USER_ADDRESS="${USER_ADDRESS:-GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX}"

# Factor de conversión: 1 token = 10,000,000 stroops (7 decimales)
STROOPS_PER_TOKEN=10000000

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 2: COLORES PARA OUTPUT
#
# Códigos ANSI para colorear la salida en terminal.
# ═══════════════════════════════════════════════════════════════════════════

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'  # No Color

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 3: FUNCIONES HELPER
#
# Utilidades para imprimir mensajes, convertir montos y validar.
# ═══════════════════════════════════════════════════════════════════════════

# Imprime mensaje informativo
print_info() {
    echo -e "${CYAN}[INFO]${NC} $1"
}

# Imprime mensaje de éxito
print_success() {
    echo -e "${GREEN}[OK]${NC} $1"
}

# Imprime mensaje de error
print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Imprime mensaje de advertencia
print_warning() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

# Convierte stroops a tokens (divide por 10^7)
to_tokens() {
    local stroops="$1"
    echo "scale=7; $stroops / $STROOPS_PER_TOKEN" | bc
}

# Convierte tokens a stroops (multiplica por 10^7)
to_stroops() {
    local tokens="$1"
    echo "scale=0; $tokens * $STROOPS_PER_TOKEN / 1" | bc
}

# Acorta una dirección para mostrar
short_address() {
    local addr="$1"
    echo "${addr:0:8}...${addr: -4}"
}

# Verifica que curl está instalado
check_curl() {
    if ! command -v curl &> /dev/null; then
        print_error "curl no está instalado"
        exit 1
    fi
}

# Verifica que jq está instalado
check_jq() {
    if ! command -v jq &> /dev/null; then
        print_error "jq no está instalado. Instálalo con:"
        echo "  macOS:  brew install jq"
        echo "  Ubuntu: sudo apt install jq"
        exit 1
    fi
}

# Verifica que bc está instalado
check_bc() {
    if ! command -v bc &> /dev/null; then
        print_error "bc no está instalado"
        exit 1
    fi
}

# Verifica todas las dependencias
check_dependencies() {
    check_curl
    check_jq
    check_bc
}

# Valida que la API key está configurada
validate_config() {
    if [ -z "$API_KEY" ] || [[ "$API_KEY" == *"xxxxxxxx"* ]]; then
        print_error "API_KEY no está configurada"
        echo ""
        echo "Para obtener una API key:"
        echo "  1. Regístrate en https://api.defindex.io"
        echo "  2. Genera una API key en el dashboard"
        echo "  3. Configúrala: export API_KEY=\"tu_api_key\""
        exit 1
    fi
}

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 4: CLIENTE API
#
# Funciones para realizar peticiones HTTP a la API de DeFindex.
# IMPORTANTE: Todos los endpoints requieren autenticación con Bearer token.
# ═══════════════════════════════════════════════════════════════════════════

# Realiza una petición GET a la API
api_get() {
    local endpoint="$1"
    curl -s "${API_URL}${endpoint}" \
        -H "Authorization: Bearer ${API_KEY}" \
        -H "Content-Type: application/json"
}

# Realiza una petición POST a la API
api_post() {
    local endpoint="$1"
    local body="$2"
    curl -s -X POST "${API_URL}${endpoint}" \
        -H "Authorization: Bearer ${API_KEY}" \
        -H "Content-Type: application/json" \
        -d "$body"
}

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 5: MÉTODOS DE INTERACCIÓN CON DEFINDEX
#
# Funciones que encapsulan las operaciones principales del vault.
# ═══════════════════════════════════════════════════════════════════════════

# Obtiene la información del vault
cmd_vault_info() {
    print_info "Obteniendo información del vault..."
    print_info "Vault: $(short_address $VAULT_ADDRESS)"
    print_info "Network: $NETWORK"
    echo ""

    local response=$(api_get "/vault/${VAULT_ADDRESS}?network=${NETWORK}")

    # Verificar error
    if echo "$response" | jq -e '.error // .statusCode' > /dev/null 2>&1; then
        print_error "Error al obtener información:"
        echo "$response" | jq '.'
        exit 1
    fi

    # ─── Mostrar resultado ───
    echo "╔════════════════════════════════════════════╗"
    echo "║         INFORMACIÓN DEL VAULT              ║"
    echo "╚════════════════════════════════════════════╝"
    echo ""

    # Nombre y símbolo
    local name=$(echo "$response" | jq -r '.name // "N/A"')
    local symbol=$(echo "$response" | jq -r '.symbol // "N/A"')
    echo -e "  Nombre:  ${CYAN}$name${NC}"
    echo -e "  Símbolo: ${CYAN}$symbol${NC}"

    # APY
    echo ""
    echo -e "  ${YELLOW}─── APY ───${NC}"
    local apy=$(echo "$response" | jq -r '.apy // "N/A"')
    echo -e "  APY actual: ${GREEN}${apy}%${NC}"

    # TVL (Total Managed Funds)
    echo ""
    echo -e "  ${YELLOW}─── Total Managed Funds (TVL) ───${NC}"
    local total_amount=$(echo "$response" | jq -r '.totalManagedFunds[0].total_amount // "0"')
    if [ "$total_amount" != "0" ] && [ "$total_amount" != "null" ]; then
        local total_tokens=$(to_tokens "$total_amount")
        echo -e "  Total: ${GREEN}$total_tokens${NC} tokens"
        echo "    Raw: $total_amount stroops"
    fi

    # Fees
    echo ""
    echo -e "  ${YELLOW}─── Fees ───${NC}"
    local vault_fee=$(echo "$response" | jq -r '.feesBps.vaultFee // "0"')
    local defindex_fee=$(echo "$response" | jq -r '.feesBps.defindexFee // "0"')
    local vault_pct=$(echo "scale=2; $vault_fee / 100" | bc)
    local defindex_pct=$(echo "scale=2; $defindex_fee / 100" | bc)
    echo -e "  Vault Fee:    ${CYAN}${vault_fee} bps (${vault_pct}%)${NC}"
    echo -e "  DeFindex Fee: ${CYAN}${defindex_fee} bps (${defindex_pct}%)${NC}"

    # Estrategias
    echo ""
    echo -e "  ${YELLOW}─── Estrategias ───${NC}"
    echo "$response" | jq -r '.assets[]?.strategies[]? | "  • \(.name) (paused: \(.paused))"' 2>/dev/null

    echo ""
    print_success "Información obtenida correctamente"

    # Mostrar JSON si se pasa --raw
    if [[ "$*" == *"--raw"* ]]; then
        echo ""
        echo "─── JSON COMPLETO ───"
        echo "$response" | jq '.'
    fi
}

# Obtiene el balance del usuario en el vault
cmd_balance() {
    local user="${1:-$USER_ADDRESS}"

    # Validar dirección
    if [[ "$user" == *"XXXXXXXX"* ]]; then
        print_error "Especifica una dirección o configura USER_ADDRESS"
        echo "Uso: $0 balance [address]"
        exit 1
    fi

    print_info "Consultando balance..."
    print_info "Usuario: $(short_address $user)"
    print_info "Vault: $(short_address $VAULT_ADDRESS)"
    echo ""

    local response=$(api_get "/vault/${VAULT_ADDRESS}/balance?from=${user}&network=${NETWORK}")

    # Verificar error
    if echo "$response" | jq -e '.error' > /dev/null 2>&1; then
        print_error "Error al obtener balance:"
        echo "$response" | jq '.error'
        exit 1
    fi

    # ─── Mostrar resultado ───
    echo "╔════════════════════════════════════════════╗"
    echo "║           BALANCE EN EL VAULT              ║"
    echo "╚════════════════════════════════════════════╝"
    echo ""

    # dfTokens (shares) - IMPORTANTE: Es dfTokens, NO shares
    local df_tokens=$(echo "$response" | jq -r '.dfTokens // "0"')
    if [ "$df_tokens" != "0" ] && [ "$df_tokens" != "null" ]; then
        local formatted=$(to_tokens "$df_tokens")
        echo -e "  dfTokens (shares): ${GREEN}$formatted${NC}"
        echo "    Raw: $df_tokens stroops"
    else
        echo -e "  dfTokens: ${YELLOW}0${NC}"
    fi

    # Underlying Balance - IMPORTANTE: Es un ARRAY
    echo ""
    echo -e "  ${YELLOW}─── Underlying Balance ───${NC}"
    local count=$(echo "$response" | jq -r '.underlyingBalance | length // 0')
    if [ "$count" -gt 0 ]; then
        for i in $(seq 0 $((count - 1))); do
            local amount=$(echo "$response" | jq -r ".underlyingBalance[$i] // \"0\"")
            if [ "$amount" != "0" ] && [ "$amount" != "null" ]; then
                local formatted=$(to_tokens "$amount")
                echo -e "  Asset $((i + 1)): ${GREEN}$formatted${NC} tokens"
                echo "    Raw: $amount stroops"
            fi
        done
    else
        echo "  Sin balance de assets"
    fi

    echo ""
    print_success "Balance obtenido correctamente"

    # Mostrar JSON si se pasa --raw
    if [[ "$*" == *"--raw"* ]]; then
        echo ""
        echo "─── JSON COMPLETO ───"
        echo "$response" | jq '.'
    fi
}

# Genera el XDR para depositar
cmd_deposit() {
    local amount_tokens="$1"
    local invest="false"

    # Parsear argumentos
    if [ -z "$amount_tokens" ]; then
        print_error "Especifica un monto: $0 deposit <amount> [--invest]"
        exit 1
    fi

    if [[ "$*" == *"--invest"* ]]; then
        invest="true"
    fi

    # Validar usuario
    if [[ "$USER_ADDRESS" == *"XXXXXXXX"* ]]; then
        print_error "Configura USER_ADDRESS"
        exit 1
    fi

    local amount_stroops=$(to_stroops "$amount_tokens")

    print_info "Generando XDR de depósito..."
    print_info "Monto: $amount_tokens tokens ($amount_stroops stroops)"
    print_info "Usuario: $(short_address $USER_ADDRESS)"
    print_info "Invest: $invest"
    echo ""

    # Request body
    # IMPORTANTE: "amounts" es un ARRAY porque un vault puede contener múltiples tokens.
    # El orden de los montos debe coincidir con el orden de assets en el vault.
    # Ejemplo vault con 2 tokens: "amounts": [monto_token1, monto_token2]
    local body=$(cat <<EOF
{
    "amounts": [$amount_stroops],
    "caller": "$USER_ADDRESS",
    "invest": $invest,
    "slippageBps": 100
}
EOF
)

    local response=$(api_post "/vault/${VAULT_ADDRESS}/deposit?network=${NETWORK}" "$body")

    # Verificar error
    if echo "$response" | jq -e '.error' > /dev/null 2>&1; then
        print_error "Error al generar XDR:"
        echo "$response" | jq '.'
        exit 1
    fi

    # Extraer XDR
    local xdr=$(echo "$response" | jq -r '.xdr // .unsignedTransaction // empty')

    if [ -z "$xdr" ]; then
        print_error "No se recibió XDR en la respuesta"
        exit 1
    fi

    # ─── Mostrar resultado ───
    echo "╔════════════════════════════════════════════╗"
    echo "║        XDR DE DEPÓSITO GENERADO            ║"
    echo "╚════════════════════════════════════════════╝"
    echo ""
    echo -e "  ${YELLOW}Próximos pasos:${NC}"
    echo "  1. Copia el XDR de abajo"
    echo "  2. Fírmalo en: https://laboratory.stellar.org"
    echo "  3. Envíalo con: $0 send <xdr_firmado>"
    echo ""
    print_success "XDR generado correctamente"
    echo ""
    echo "─── XDR (copiar) ───"
    echo "$xdr"
}

# Genera el XDR para retirar
cmd_withdraw() {
    local amount_tokens="$1"

    if [ -z "$amount_tokens" ]; then
        print_error "Especifica un monto: $0 withdraw <amount>"
        exit 1
    fi

    # Validar usuario
    if [[ "$USER_ADDRESS" == *"XXXXXXXX"* ]]; then
        print_error "Configura USER_ADDRESS"
        exit 1
    fi

    local amount_stroops=$(to_stroops "$amount_tokens")

    print_info "Generando XDR de retiro..."
    print_info "Monto: $amount_tokens tokens ($amount_stroops stroops)"
    print_info "Usuario: $(short_address $USER_ADDRESS)"
    echo ""

    # Request body
    # IMPORTANTE: "amounts" es un ARRAY porque un vault puede contener múltiples tokens.
    # El orden de los montos debe coincidir con el orden de assets en el vault.
    local body=$(cat <<EOF
{
    "amounts": [$amount_stroops],
    "caller": "$USER_ADDRESS",
    "slippageBps": 100
}
EOF
)

    local response=$(api_post "/vault/${VAULT_ADDRESS}/withdraw?network=${NETWORK}" "$body")

    # Verificar error
    if echo "$response" | jq -e '.error' > /dev/null 2>&1; then
        print_error "Error al generar XDR:"
        echo "$response" | jq '.'
        exit 1
    fi

    # Extraer XDR
    local xdr=$(echo "$response" | jq -r '.xdr // .unsignedTransaction // empty')

    if [ -z "$xdr" ]; then
        print_error "No se recibió XDR en la respuesta"
        exit 1
    fi

    # ─── Mostrar resultado ───
    echo "╔════════════════════════════════════════════╗"
    echo "║         XDR DE RETIRO GENERADO             ║"
    echo "╚════════════════════════════════════════════╝"
    echo ""
    echo -e "  ${YELLOW}Próximos pasos:${NC}"
    echo "  1. Copia el XDR de abajo"
    echo "  2. Fírmalo en: https://laboratory.stellar.org"
    echo "  3. Envíalo con: $0 send <xdr_firmado>"
    echo ""
    print_success "XDR generado correctamente"
    echo ""
    echo "─── XDR (copiar) ───"
    echo "$xdr"
}

# Envía una transacción firmada
cmd_send() {
    local xdr="$1"

    if [ -z "$xdr" ]; then
        print_error "Especifica el XDR firmado: $0 send <xdr>"
        exit 1
    fi

    # Si es un archivo, leer el contenido
    if [ -f "$xdr" ]; then
        print_info "Leyendo XDR desde archivo..."
        xdr=$(cat "$xdr" | tr -d '\n')
    fi

    print_info "Enviando transacción..."
    print_info "Network: $NETWORK"
    print_info "XDR length: ${#xdr} caracteres"
    echo ""

    local body=$(cat <<EOF
{
    "xdr": "$xdr"
}
EOF
)

    local response=$(api_post "/send?network=${NETWORK}" "$body")

    # Verificar error
    if echo "$response" | jq -e '.error' > /dev/null 2>&1; then
        print_error "Error al enviar transacción:"
        echo "$response" | jq '.'
        exit 1
    fi

    # ─── Mostrar resultado ───
    echo "╔════════════════════════════════════════════╗"
    echo "║        TRANSACCIÓN ENVIADA                 ║"
    echo "╚════════════════════════════════════════════╝"
    echo ""

    local hash=$(echo "$response" | jq -r '.hash // .txHash // empty')
    if [ -n "$hash" ]; then
        echo -e "  Hash: ${CYAN}$hash${NC}"
        echo ""
        echo "  Ver en explorer:"
        if [ "$NETWORK" == "mainnet" ]; then
            echo "  https://stellar.expert/explorer/public/tx/$hash"
        else
            echo "  https://stellar.expert/explorer/testnet/tx/$hash"
        fi
    fi

    echo ""
    print_success "Transacción enviada correctamente"
}

# Muestra la ayuda
cmd_help() {
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════════════════╗"
    echo "║                     DeFindex Integration Demo - CLI                       ║"
    echo "╚═══════════════════════════════════════════════════════════════════════════╝"
    echo ""
    echo "  Uso: $0 <comando> [opciones]"
    echo ""
    echo "  Comandos disponibles:"
    echo ""
    echo "    vault-info              Muestra información del vault (APY, TVL, fees)"
    echo "    vault-info --raw        Incluye JSON completo"
    echo ""
    echo "    balance [address]       Muestra el balance en el vault"
    echo "                            Si no se especifica, usa USER_ADDRESS"
    echo ""
    echo "    deposit <amount>        Genera XDR para depositar (en tokens)"
    echo "    deposit <amount> --invest  Con auto-inversión en estrategias"
    echo ""
    echo "    withdraw <amount>       Genera XDR para retirar (en tokens)"
    echo ""
    echo "    send <xdr>              Envía una transacción firmada"
    echo "    send /path/to/file.txt  Lee XDR desde archivo"
    echo ""
    echo "  Configuración (variables de entorno):"
    echo ""
    echo "    API_KEY         Tu API key de DeFindex (REQUERIDO)"
    echo "    VAULT_ADDRESS   Dirección del vault"
    echo "    USER_ADDRESS    Tu dirección Stellar"
    echo "    NETWORK         testnet o mainnet"
    echo ""
    echo "  Ejemplos:"
    echo ""
    echo "    $0 vault-info"
    echo "    $0 balance"
    echo "    $0 balance GABC...XYZ"
    echo "    $0 deposit 10"
    echo "    $0 deposit 5 --invest"
    echo "    $0 withdraw 10"
    echo "    $0 send \"AAAAAgAAAA...\""
    echo ""
}

# ═══════════════════════════════════════════════════════════════════════════
# SECCIÓN 6: PUNTO DE ENTRADA (CLI)
#
# Parsea los argumentos y ejecuta el comando correspondiente.
# ═══════════════════════════════════════════════════════════════════════════

main() {
    local command="$1"
    shift 2>/dev/null  # Remover primer argumento

    # Mostrar ayuda si no hay comando
    if [ -z "$command" ] || [ "$command" == "--help" ] || [ "$command" == "-h" ]; then
        cmd_help
        exit 0
    fi

    # Verificar dependencias
    check_dependencies

    # Validar configuración
    validate_config

    # Mostrar info de conexión
    echo ""
    echo -e "  Vault:   $(short_address $VAULT_ADDRESS)"
    echo -e "  Network: $NETWORK"
    echo ""

    # Ejecutar comando
    case "$command" in
        vault-info)
            cmd_vault_info "$@"
            ;;
        balance)
            cmd_balance "$@"
            ;;
        deposit)
            cmd_deposit "$@"
            ;;
        withdraw)
            cmd_withdraw "$@"
            ;;
        send)
            cmd_send "$@"
            ;;
        *)
            print_error "Comando desconocido: $command"
            cmd_help
            exit 1
            ;;
    esac
}

# Ejecutar
main "$@"
