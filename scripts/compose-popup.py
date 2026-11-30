from pathlib import Path
import sys

from PIL import Image, ImageDraw, ImageFilter

source = Path(sys.argv[1])
target = Path(sys.argv[2] if len(sys.argv) > 2 else "store/screenshots/05-popup.png")

popup = Image.open(source).convert("RGBA")
popup = popup.crop((0, 0, popup.width, min(popup.height, 460)))
scale = 1.35
popup = popup.resize((int(popup.width * scale), int(popup.height * scale)), Image.LANCZOS)

width, height = 1280, 800
canvas = Image.new("RGB", (width, height), "#0f172a")
draw = ImageDraw.Draw(canvas)

# Vertical gradient background.
for y in range(height):
    ratio = y / height
    r = int(15 + 4 * ratio)
    g = int(23 + 8 * ratio)
    b = int(42 + 12 * ratio)
    draw.line([(0, y), (width, y)], fill=(r, g, b))

# Soft accent glow behind the popup.
glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow)
cx, cy = width // 2, height // 2
for radius in range(420, 120, -20):
    alpha = int(2 + (420 - radius) / 12)
    glow_draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=(34, 197, 94, alpha))
glow = glow.filter(ImageFilter.GaussianBlur(40))
canvas = Image.alpha_composite(canvas.convert("RGBA"), glow)

# Shadow.
shadow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
shadow_draw = ImageDraw.Draw(shadow)
px = (width - popup.width) // 2
py = (height - popup.height) // 2
shadow_draw.rounded_rectangle((px - 6, py + 18, px + popup.width + 6, py + popup.height + 18), radius=20, fill=(0, 0, 0, 160))
shadow = shadow.filter(ImageFilter.GaussianBlur(28))
canvas = Image.alpha_composite(canvas, shadow)

# Masked popup with rounded corners.
mask = Image.new("L", popup.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, popup.width - 1, popup.height - 1), radius=18, fill=255)
canvas.paste(popup, (px, py), mask)

target.parent.mkdir(parents=True, exist_ok=True)
canvas.convert("RGB").save(target, quality=95)
print(f"wrote {target} ({target.stat().st_size} bytes)")
