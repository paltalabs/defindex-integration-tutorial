# Checklist de Producción - Video Tutorial DeFindex

## Estado General
- **Video:** Tutorial: Integración DeFindex para Wallets
- **Duración estimada:** ~8:45 minutos
- **Total clips:** 13

---

## PRE-PRODUCCIÓN

### Guion y Planificación
- [x] Guion completo escrito (`docs/guion-video.md`)
- [x] Estructura de clips definida (12 clips, timing definido)
- [x] Tabla de recursos multimedia (assets identificados)

### Código y Demos Funcionales
- [x] Demo CLI con cURL (`cli-curl/defindex.sh`)
- [x] Demo Backend Node.js (`backend-node/src/index.ts`)
- [x] Demo Frontend React + API (`frontend-api/src/App.tsx`)
- [x] Variables de entorno ejemplo (`.env.example` en cada demo)
- [x] Documentación técnica (`src/demo/docs/notas-desarrollo.md`)
- [x] Postman Collection (`src/demo/docs/postman_collection.json`)

### Assets Gráficos / Motion Graphics
- [x] Logo DeFindex (`assets/img/defindex.svg`) - Clip 1
- [x] Diagrama Wallet → DeFindex → Yield (`assets/img/01_wallet-protocol-yield.png`) - Clip 2
- [x] Animación Vault + Estrategias (`assets/vid/02_vault-futurista.mp4`) - Clip 3
- [x] Tabla de roles gráfico (`assets/img/02_roles-table.png`) - Clip 4
- [x] Mockup UI Wallet - Balance (`assets/img/04_yield-mock.png`) - Clip 7
- [x] Animación flujo depósito (`assets/vid/03_flujo-transaccion.mp4`) - Clip 8
- [x] Pasos de transacción (`assets/img/05_transaction-steps.png`) - Clip 8
- [x] Gráfico comparativo SDK vs API (`assets/img/06_api-sdk.png`) - Clip 10
- [x] Checklist animado resumen - Clip 11 (crear en edición)

### QR Codes (`assets/img/qr_codes_defindex/`)
- [x] qr_documentacion.png
- [x] qr_api_docs.png
- [x] qr_api_base.png
- [x] qr_discord.png
- [x] qr_postman.png
- [x] qr_website.png
- [x] qr_github.png
- [x] qr_twitter.png
- [x] qr_npm_sdk.png

### Música y Audio
- [ ] Música de fondo (intro/outro)
- [ ] Música ambiente (durante demo)
- [ ] Efectos de sonido (transiciones)

---

## PRODUCCIÓN

### Grabaciones de Cámara (Speaker) — En persona
| Clip | Sección | Duración | Estado |
|------|---------|----------|--------|
| 1 | Intro - Presentación | 20 seg | [ ] |
| 2 | Problema y Solución + Explicación protocolo | ~90 seg | [ ] |
| 12 | Resumen final | 30 seg | [ ] |
| 13 | CTA - Call to Action + Redes sociales | 30 seg | [ ] |

**Total cámara:** ~3 minutos

### Grabaciones de Pantalla (Screen Recording) — En computador

#### Parte 2: API Key y Postman
| Clip | Sección | Qué grabar | Duración | Estado |
|------|---------|------------|----------|--------|
| 3 | Config + API Key | Dashboard obtención API key + Postman collection | 45 seg | [ ] |

#### Parte 3: Código del Demo (VS Code)
| Clip | Sección | Qué grabar | Duración | Estado |
|------|---------|------------|----------|--------|
| 4 | Estructura General | Navegar secciones de App.tsx | 30 seg | [ ] |
| 5 | Cliente API | Mostrar funciones apiGet/apiPost | 45 seg | [ ] |
| 6 | Métodos de Interacción | Mostrar getVaultInfo, getUserBalance, generateDepositXdr | 60 seg | [ ] |

#### Parte 3 (cont): Endpoints en acción
| Clip | Sección | Qué grabar | Duración | Estado |
|------|---------|------------|----------|--------|
| 7 | Info Vault + APY + TVL | Ejecutar GET /vault en Postman, mostrar JSON | 45 seg | [ ] |
| 8 | Balance Usuario | Demo UI con balance del usuario conectado | 30 seg | [ ] |
| 9 | Depositar | Demo UI flujo completo: ingresar monto → firmar → confirmar | 60 seg | [ ] |
| 10 | Retirar | Demo UI flujo completo: ingresar monto → firmar → confirmar | 45 seg | [ ] |

#### Parte 4: SDK
| Clip | Sección | Qué grabar | Duración | Estado |
|------|---------|------------|----------|--------|
| 11 | Mención SDK | Captura de npm @defindex/sdk | 15 seg | [ ] |

**Total pantalla:** ~5:45 minutos

### Configuración para Grabación
- [x] Cuenta testnet con fondos (usar friendbot)
- [x] API Key válida configurada
- [x] Vault de prueba con fondos
- [x] VS Code con tema oscuro
- [ ] Terminal limpia
- [ ] Resolución 1920x1080

---

## POST-PRODUCCIÓN

### Edición por Clip
| Clip | Contenido | Overlays/Assets | Estado |
|------|-----------|-----------------|--------|
| 1 | Intro cámara | Logo animado | [ ] |
| 2 | Explicación protocolo | Diagrama + Animación vault + Tabla roles | [ ] |
| 3 | Config API Key | Grabación dashboard + Postman | [ ] |
| 4 | Estructura código | Grabación VS Code | [ ] |
| 5 | Cliente API | Grabación VS Code + highlights código | [ ] |
| 6 | Métodos interacción | Grabación VS Code + highlights código | [ ] |
| 7 | Info Vault | Grabación Postman + highlights JSON | [ ] |
| 8 | Balance Usuario | Grabación Demo UI | [ ] |
| 9 | Depositar | Grabación Demo UI + pasos transacción | [ ] |
| 10 | Retirar | Grabación Demo UI | [ ] |
| 11 | SDK | Captura NPM + gráfico SDK/API | [ ] |
| 12 | Resumen | Cámara + Checklist animado | [ ] |
| 13 | CTA | Cámara + QR codes + redes | [ ] |

### Revisión y Correcciones
- [ ] Revisión de audio (niveles)
- [ ] Corrección de color
- [ ] Sincronización audio/video
- [ ] Subtítulos (español)
- [ ] Subtítulos (inglés) - opcional

### Export y Publicación
- [ ] Export 1080p para YouTube
- [ ] Export 1080p para Twitter/X (versión corta opcional)
- [ ] Thumbnail diseñado
- [ ] Título optimizado SEO
- [ ] Descripción con links
- [ ] Tags definidos
- [ ] Subir a YouTube
- [ ] Publicar en redes

---

## RESUMEN DE PROGRESO

| Fase | Completado | Total | % |
|------|------------|-------|---|
| **Pre-producción: Guion** | 3 | 3 | 100% |
| **Pre-producción: Código** | 6 | 6 | 100% |
| **Pre-producción: Assets gráficos** | 8 | 9 | 89% |
| **Pre-producción: QR Codes** | 9 | 9 | 100% |
| **Pre-producción: Audio** | 0 | 3 | 0% |
| **Producción: Cámara** | 4 | 4 | 100% |
| **Producción: Pantalla** | 1 | 9 | 11% |
| **Post-producción: Edición** | 0 | 13 | 0% |
| **Post-producción: Review** | 0 | 5 | 0% |
| **Post-producción: Export** | 0 | 8 | 0% |

---

## Inventario de Assets

### Imágenes (`assets/img/`)
| Archivo | Descripción | Clip |
|---------|-------------|------|
| `defindex.svg` | Logo DeFindex | 1 |
| `01_wallet-protocol-yield.png` | Diagrama flujo | 2 |
| `02_roles-table.png` | Tabla de roles | 2 |
| `04_yield-mock.png` | Mockup Balance | 8 |
| `05_transaction-steps.png` | Pasos transacción | 9 |
| `06_api-sdk.png` | Comparación API/SDK | 11 |

### Videos (`assets/vid/`)
| Archivo | Descripción | Clip |
|---------|-------------|------|
| `02_vault-futurista.mp4` | Animación vault | 2 |
| `03_flujo-transaccion.mp4` | Flujo depósito | 9 |
| `Grabación...4.11.12.mov` | Obtención API Key | 3 |

### QR Codes (`assets/img/qr_codes_defindex/`)
9 códigos QR listos para CTA (Clip 13)

---

## URLs y Recursos

| Recurso | URL |
|---------|-----|
| Documentación | https://docs.defindex.io/ |
| API Docs | https://api.defindex.io/docs |
| API Base URL | https://api.defindex.io |
| Discord | https://discord.gg/8qHbAYmZ8g |
| Website Principal | https://www.defindex.io/ |
| GitHub Repo | https://github.com/paltalabs/defindex |
| Twitter/X | https://x.com/defindex_ |
| npm SDK | https://www.npmjs.com/package/@defindex/sdk |
| Vault Testnet | https://stellar.expert/explorer/testnet/contract/CCLV4H7WTLJQ7ATLHBBQV2WW3OINF3FOY5XZ7VPHZO7NH3D2ZS4GFSF6 |

---
## Notas

### Lo que está listo para grabar
- [x] Scripts de demo funcionan y están documentados
- [x] Estructura de secciones clara para el video
- [x] Código organizado para mostrar en pantalla
- [x] Assets gráficos preparados (89%)
- [x] QR codes generados

### Próximos pasos prioritarios

**Grabaciones en computador (screen recording):**
1. [x] Clip 3: Dashboard API key + Postman collection
2. [ ] Clip 4: VS Code - Navegar secciones App.tsx
3. [ ] Clip 5: VS Code - Funciones apiGet/apiPost
4. [ ] Clip 6: VS Code - Métodos de interacción
5. [ ] Clip 7: Postman - Ejecutar GET /vault
6. [ ] Clip 8: Demo UI - Balance usuario
7. [ ] Clip 9: Demo UI - Flujo depósito completo
8. [ ] Clip 10: Demo UI - Flujo retiro completo
9. [x] Clip 11: Captura npm @defindex/sdk

**Grabaciones en persona (cámara):**
1. [x] Clip 1: Intro - Presentación
2. [x] Clip 2: Problema y Solución + Protocolo + Roles
3. [x] Clip 12: Resumen final
4. [x] Clip 13: CTA + Redes sociales

**Post-producción:**
1. [ ] Seleccionar música de fondo
2. [ ] Crear checklist animado (Clip 12)
