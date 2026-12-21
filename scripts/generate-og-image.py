#!/usr/bin/env python3
"""Render the 1200x630 social preview with real font files, not generated lettering."""

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1200, 630
CREAM = (244, 241, 234)
CREAM_DEEP = (235, 230, 219)
CHARCOAL = (28, 25, 21)
MUTED = (74, 68, 60)
TERRACOTTA = (138, 75, 47)
GREEN = (31, 74, 56)
WHITE = (251, 249, 244)

SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"


def wrap(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if draw.textlength(trial, font=font) <= max_width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def main() -> None:
    image = Image.new("RGB", (WIDTH, HEIGHT), CREAM)
    draw = ImageDraw.Draw(image)

    draw.rectangle((0, 0, 14, HEIGHT), fill=TERRACOTTA)
    draw.rectangle((0, 548, WIDTH, HEIGHT), fill=CHARCOAL)

    # Subtle station grid on the right, kept clear of the text column.
    origin_x, origin_y = 860, 78
    cell, gap = 68, 14
    for row in range(5):
        for col in range(4):
            x = origin_x + col * (cell + gap)
            y = origin_y + row * (cell + gap)
            fill = CREAM_DEEP if (row + col) % 2 == 0 else WHITE
            outline = TERRACOTTA if (row, col) in {(1, 1), (2, 2), (3, 0)} else (196, 186, 170)
            draw.rounded_rectangle((x, y, x + cell, y + cell), radius=10, fill=fill, outline=outline, width=2)
            if (row + col) % 3 == 0:
                draw.ellipse((x + 24, y + 24, x + 44, y + 44), outline=GREEN, width=2)

    eyebrow_font = ImageFont.truetype(SANS_BOLD, 18)
    headline_font = ImageFont.truetype(SERIF, 68)
    subtitle_font = ImageFont.truetype(SANS, 28)
    strip_font = ImageFont.truetype(SANS, 22)

    eyebrow = "US SHARED & COMMISSARY KITCHENS"
    eyebrow_w = draw.textlength(eyebrow, font=eyebrow_font)
    badge = (72, 64, 72 + eyebrow_w + 36, 108)
    draw.rounded_rectangle(badge, radius=22, fill=WHITE, outline=TERRACOTTA, width=2)
    draw.text((90, 74), eyebrow, font=eyebrow_font, fill=TERRACOTTA)

    draw.text((72, 148), "Commissary Directory", font=headline_font, fill=CHARCOAL)

    subtitle = (
        "Find licensed shared commercial kitchens, food truck hubs, "
        "published hourly rates & local rulebooks across the US."
    )
    y = 250
    for line in wrap(draw, subtitle, subtitle_font, 720):
        draw.text((72, y), line, font=subtitle_font, fill=MUTED)
        y += 40

    strip = "35+ Verified Kitchens   •   13 Local Rulebooks   •   commissary-directory.apps.grok.bot"
    draw.text((72, 574), strip, font=strip_font, fill=CREAM)

    image.save("public/og-image.png", format="PNG", optimize=True)


if __name__ == "__main__":
    main()
