"""Recorta el fondo magenta de las ilustraciones navideñas y exporta a WebP.

Uso: python scripts/recortar-navidad.py
Lee la versión más reciente de cada imagen en scripts/navidad-raw/ y escribe:
  - ilustraciones con fondo transparente en public/navidad/
  - fotos de producto en public/images-products/t-shirt/navidad/
"""

import glob
import os

import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
RAW = os.path.join(ROOT, "scripts", "navidad-raw")
OUT_ILU = os.path.join(ROOT, "public", "navidad")
OUT_POLOS = os.path.join(ROOT, "public", "images-products", "t-shirt", "navidad")

ILUSTRACIONES = ["mono-arbol", "mono-gorro", "mono-paneton", "taller", "regalo"]
POLOS = ["polo-arbol", "polo-tokens", "polo-merry-merge", "polo-commit"]
MAGENTA = np.array([255.0, 0.0, 255.0])


def ultima(nombre):
    archivos = sorted(glob.glob(os.path.join(RAW, f"{nombre}-*.*")), key=os.path.getmtime)
    if not archivos:
        raise SystemExit(f"Falta {nombre} en {RAW}")
    return archivos[-1]


def recortar(ruta, max_lado):
    rgb = np.asarray(Image.open(ruta).convert("RGB")).astype(np.float64)
    # Distancia al magenta: cerca de 0 es fondo, lejos es figura
    dist = np.linalg.norm(rgb - MAGENTA, axis=2)
    alpha = np.clip((dist - 60.0) / 90.0, 0.0, 1.0)
    # Quita el tinte magenta de los bordes: C = a*F + (1-a)*M  ->  F = (C - (1-a)*M) / a
    a = np.maximum(alpha, 1e-3)[..., None]
    limpio = np.clip((rgb - (1 - a) * MAGENTA) / a, 0, 255)
    rgba = np.dstack([limpio, alpha * 255]).astype(np.uint8)
    im = Image.fromarray(rgba, "RGBA")
    caja = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if caja:
        margen = 12
        caja = (
            max(caja[0] - margen, 0),
            max(caja[1] - margen, 0),
            min(caja[2] + margen, im.width),
            min(caja[3] + margen, im.height),
        )
        im = im.crop(caja)
    im.thumbnail((max_lado, max_lado), Image.LANCZOS)
    return im


def main():
    os.makedirs(OUT_ILU, exist_ok=True)
    os.makedirs(OUT_POLOS, exist_ok=True)
    for nombre in ILUSTRACIONES:
        lado = 512 if nombre == "mono-gorro" else 1400
        im = recortar(ultima(nombre), lado)
        destino = os.path.join(OUT_ILU, f"{nombre}.webp")
        im.save(destino, "WEBP", quality=88, method=6)
        print(f"{destino}  {im.size}  {os.path.getsize(destino) // 1024} KB")
    for nombre in POLOS:
        im = Image.open(ultima(nombre)).convert("RGB")
        im.thumbnail((1024, 1024), Image.LANCZOS)
        destino = os.path.join(OUT_POLOS, f"{nombre}.webp")
        im.save(destino, "WEBP", quality=86, method=6)
        print(f"{destino}  {im.size}  {os.path.getsize(destino) // 1024} KB")


if __name__ == "__main__":
    main()
