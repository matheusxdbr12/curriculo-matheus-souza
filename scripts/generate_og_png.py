#!/usr/bin/env python3
"""Gera public/og-cover.png (1200x630) para preview rico no LinkedIn e WhatsApp."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public" / "og-cover.png"

img = Image.new("RGB", (1200, 630), (9, 11, 22))
draw = ImageDraw.Draw(img)

# Grade sutil pixelada
for x in range(0, 1200, 36):
    draw.line([(x, 0), (x, 630)], fill=(22, 26, 48), width=1)
for y in range(0, 630, 36):
    draw.line([(0, y), (1200, y)], fill=(22, 26, 48), width=1)

# Cartao central
draw.rounded_rectangle([48, 48, 1152, 582], radius=28, fill=(15, 19, 38), outline=(139, 92, 246), width=3)
# Barra de acento no topo
draw.rectangle([76, 48, 1124, 55], fill=(34, 211, 238))

def load_font(size: int, bold: bool = False):
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

f_kicker = load_font(22, bold=True)
f_title = load_font(62, bold=True)
f_sub = load_font(28, bold=True)
f_body = load_font(22, bold=False)
f_pill = load_font(20, bold=True)

draw.text((100, 115), "CURRICULO INTERATIVO 16-BITS  •  PT-BR / EN", fill=(34, 211, 238), font=f_kicker)
draw.text((100, 170), "Matheus de Souza", fill=(248, 250, 252), font=f_title)
draw.text((100, 260), "Analista de Suporte de TI • IT Operations • Infraestrutura • ITSM", fill=(203, 213, 225), font=f_sub)
draw.text((100, 325), "+4 Anos de Experiencia  |  GLPI • Active Directory • Windows Server • SLA", fill=(148, 163, 184), font=f_body)
draw.text((100, 362), "Pos-Graduacao em BI, Big Data & IA  |  Recife, PE", fill=(148, 163, 184), font=f_body)

# 3 Badges de tema
pills = [
    (100, 440, 320, 496, (124, 58, 237), (196, 181, 253), "DARK-ARCADE", (255, 255, 255)),
    (342, 440, 562, 496, (185, 28, 28), (250, 204, 21), "16-BIT MARIO", (254, 240, 138)),
    (584, 440, 804, 496, (4, 120, 87), (245, 158, 11), "16-BIT ZELDA", (253, 230, 138)),
]
for x1, y1, x2, y2, bg, border, label, fg in pills:
    draw.rounded_rectangle([x1, y1, x2, y2], radius=12, fill=bg, outline=border, width=2)
    draw.text((x1 + 28, y1 + 15), label, fill=fg, font=f_pill)

# Retrato pixel-art estilizado do Matheus a direita (bloco 10x10 por pixel)
px = 895
py = 165
s = 14
def r(gx, gy, gw, gh, color):
    draw.rectangle([px + gx * s, py + gy * s, px + (gx + gw) * s, py + (gy + gh) * s], fill=color)

draw.rounded_rectangle([px - 22, py - 22, px + 16 * s + 22, py + 18 * s + 22], radius=22, fill=(10, 13, 28), outline=(34, 211, 238), width=2)
r(4, 0, 8, 1, (51, 65, 85))
r(3, 1, 10, 1, (30, 41, 59))
r(4, 2, 8, 2, (30, 22, 18))
r(1, 3, 2, 6, (15, 23, 42))
r(1, 5, 1, 2, (34, 211, 238))
r(13, 3, 2, 6, (15, 23, 42))
r(14, 5, 1, 2, (34, 211, 238))
r(4, 4, 8, 7, (232, 184, 156))
r(5, 5, 2, 1, (29, 21, 17))
r(9, 5, 2, 1, (29, 21, 17))
r(5, 6, 2, 2, (26, 19, 16))
r(5, 6, 1, 1, (255, 255, 255))
r(9, 6, 2, 2, (26, 19, 16))
r(9, 6, 1, 1, (255, 255, 255))
r(4, 8, 1, 3, (36, 27, 22))
r(11, 8, 1, 3, (36, 27, 22))
r(5, 9, 6, 1, (36, 27, 22))
r(5, 10, 6, 2, (36, 27, 22))
r(6, 10, 4, 1, (181, 118, 94))
r(3, 12, 10, 5, (17, 20, 30))
r(4, 12, 1, 5, (7, 9, 14))
r(11, 12, 1, 5, (7, 9, 14))
r(6, 12, 4, 1, (139, 92, 246))

draw.text((100, 530), "matheusxdbr12.github.io/curriculo-matheus-souza", fill=(100, 116, 139), font=f_body)

OUT.parent.mkdir(parents=True, exist_ok=True)
img.save(OUT, format="PNG", optimize=True)
print(f"OK: {OUT} ({OUT.stat().st_size} bytes)")
