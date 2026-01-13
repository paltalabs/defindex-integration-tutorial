#!/usr/bin/env python3
"""
Script para generar códigos QR con estética DeFindex.
Paleta: Dark Teal + Lime Green + Purple accents
"""

import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers import RoundedModuleDrawer
from qrcode.image.styles.colormasks import RadialGradiantColorMask
from pathlib import Path
from PIL import Image, ImageDraw


# Colores DeFindex (de recursos-multimedia.md)
COLORS = {
    "primary_lime": "#D3FFB4",
    "primary_hover": "#E5FFCF",
    "dark": "#033036",
    "dark_cyan": "#014751",
    "dark_cyan_2": "#024852",
    "purple": "#DEC9F4",
    "light_cyan": "#D3FBFF",
    "white": "#FFFFFF",
}


def hex_to_rgb(hex_color: str) -> tuple:
    """Convierte color hex a RGB."""
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))


# Diccionario con todos los recursos y sus URLs
RECURSOS = {
    "documentacion": {
        "url": "https://docs.defindex.io/",
        "nombre": "Documentación DeFindex"
    },
    "api_docs": {
        "url": "https://api.defindex.io/docs",
        "nombre": "API Docs"
    },
    "api_base": {
        "url": "https://api.defindex.io",
        "nombre": "API Base URL"
    },
    "api_register": {
        "url": "https://api.defindex.io/register",
        "nombre": "API Register URL"
    },
    "discord": {
        "url": "https://discord.gg/8qHbAYmZ8g",
        "nombre": "Discord"
    },
    "postman": {
        "url": "https://github.com/paltalabs/defindex/blob/main/apps/docs/wallet-developer/postman_collection.json",
        "nombre": "Postman Collection"
    },
    "website": {
        "url": "https://www.defindex.io/",
        "nombre": "Website Principal"
    },
    "github": {
        "url": "https://github.com/paltalabs/defindex",
        "nombre": "GitHub Repo"
    },
    "twitter": {
        "url": "https://x.com/defindex_",
        "nombre": "Twitter/X"
    },
    "npm_sdk": {
        "url": "https://www.npmjs.com/package/@defindex/sdk",
        "nombre": "npm SDK"
    },
}


def crear_fondo_gradiente(size: int, padding: int) -> Image.Image:
    """Crea un fondo con gradiente radial estilo DeFindex."""
    total_size = size + (padding * 2)
    img = Image.new("RGB", (total_size, total_size), hex_to_rgb(COLORS["dark"]))
    draw = ImageDraw.Draw(img)

    center = total_size // 2
    max_radius = int(total_size * 0.7)

    # Gradiente radial de dark_cyan a dark
    for r in range(max_radius, 0, -2):
        ratio = r / max_radius
        color = tuple(
            int(hex_to_rgb(COLORS["dark_cyan"])[i] * ratio +
                hex_to_rgb(COLORS["dark"])[i] * (1 - ratio))
            for i in range(3)
        )
        draw.ellipse(
            [center - r, center - r, center + r, center + r],
            fill=color
        )

    return img


def agregar_borde_redondeado(img: Image.Image, radius: int = 32) -> Image.Image:
    """Agrega esquinas redondeadas a la imagen."""
    # Crear máscara con esquinas redondeadas
    mask = Image.new("L", img.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle(
        [0, 0, img.size[0], img.size[1]],
        radius=radius,
        fill=255
    )

    # Aplicar máscara
    output = Image.new("RGBA", img.size, (0, 0, 0, 0))
    output.paste(img, mask=mask)

    return output


def generar_qr_defindex(url: str, nombre_archivo: str, carpeta: Path) -> None:
    """Genera un código QR con estética DeFindex."""

    # Crear QR con estilo
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=0,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # Generar imagen del QR con módulos lime sobre fondo dark teal
    qr_img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(),
        color_mask=RadialGradiantColorMask(
            back_color=hex_to_rgb(COLORS["dark"]),
            center_color=hex_to_rgb(COLORS["primary_lime"]),
            edge_color=hex_to_rgb(COLORS["primary_lime"]),
        )
    )

    # Convertir a RGB si es necesario
    qr_img = qr_img.convert("RGB")
    qr_size = qr_img.size[0]

    # Crear fondo con gradiente
    padding = 40
    fondo = crear_fondo_gradiente(qr_size, padding)

    # Pegar QR sobre el fondo
    fondo.paste(qr_img, (padding, padding))

    # Agregar esquinas redondeadas
    final_img = agregar_borde_redondeado(fondo, radius=32)

    # Guardar
    ruta_archivo = carpeta / f"qr_{nombre_archivo}.png"
    final_img.save(ruta_archivo, "PNG")
    print(f"✅ Generado: {ruta_archivo}")


def main():
    # Crear carpeta de salida
    carpeta_qr = Path(__file__).parent / "qr_codes_defindex"
    carpeta_qr.mkdir(exist_ok=True)

    print("🔳 Generando códigos QR con estética DeFindex...\n")
    print(f"   Fondo: Dark Teal ({COLORS['dark']})")
    print(f"   Módulos: Lime ({COLORS['primary_lime']}) redondeados\n")

    for clave, recurso in RECURSOS.items():
        generar_qr_defindex(
            url=recurso["url"],
            nombre_archivo=clave,
            carpeta=carpeta_qr
        )

    print(f"\n✨ {len(RECURSOS)} códigos QR generados en: {carpeta_qr}")


if __name__ == "__main__":
    main()
