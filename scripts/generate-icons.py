#!/usr/bin/env python3
"""Render the Fake Filler FA icon set from a single vector-like master."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
FONT = Path("/home/taala/.local/share/fonts/vazirmatn/fonts/ttf/Vazirmatn-Black.ttf")
SIZE = 1024
BG = (15, 23, 42, 255)
GREEN = (34, 197, 94, 255)
FG = (248, 250, 252, 255)

def cubic(p0, p1, p2, p3, steps=96):
    points = []
    for i in range(steps + 1):
        t = i / steps
        u = 1 - t
        x = u**3 * p0[0] + 3 * u**2 * t * p1[0] + 3 * u * t**2 * p2[0] + t**3 * p3[0]
        y = u**3 * p0[1] + 3 * u**2 * t * p1[1] + 3 * u * t**2 * p2[1] + t**3 * p3[1]
        points.append((x, y))
    return points

image = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
draw = ImageDraw.Draw(image, "RGBA")
draw.rounded_rectangle((0, 0, SIZE - 1, SIZE - 1), radius=224, fill=BG)

# A restrained Persian pointed-arch silhouette behind the monogram.
left = (286, 806)
right = (738, 806)
tip = (512, 214)
left_curve = cubic(left, (286, 430), (354, 282), tip)
right_curve = cubic(tip, (670, 282), (738, 430), right)
arch = left_curve + right_curve[1:]
draw.line(arch, fill=(34, 197, 94, 235), width=18)
draw.ellipse((501, 177, 523, 199), fill=GREEN)

font = ImageFont.truetype(str(FONT), 474)
draw.text((512, 548), "FA", font=font, fill=FG, anchor="mm")

OUT.mkdir(parents=True, exist_ok=True)
for size in (16, 32, 48, 64, 96, 128):
    image.resize((size, size), Image.Resampling.LANCZOS).save(OUT / f"icon-{size}.png")
print(f"wrote {', '.join(str(OUT / f'icon-{s}.png') for s in (16, 32, 48, 64, 96, 128))}")
