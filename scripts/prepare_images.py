"""Normalise the service pictures into one consistent 4:3 frame.

Product shots on a white background are trimmed, centred on the site's
light grey backdrop (multiply blend, so the white turns into paper and
the product keeps its edges). Full photographs are centre-cropped to 4:3.
Everything is written to public/img/<name>.webp at 1200x900.

Run from the project root:  python3 scripts/prepare_images.py
"""

from pathlib import Path

from PIL import Image, ImageChops, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public"
OUT = ROOT / "public" / "img"
W, H = 1200, 900
BACKDROP = (245, 245, 247)  # --grey, #F5F5F7

# name in public/img -> (source file, optional focus x, focus y for crops)
IMAGES = {
    "business-cards": ("professional-business-cards-printing-showcase.png", 0.5, 0.5),
    "cards-digital": ("digital-business-cards-modern-design.png", 0.5, 0.5),
    "cards-offset": ("offset-business-cards-premium-quality.png", 0.5, 0.5),
    "id-cards": ("pvc-id-cards-employee-badges.png", 0.5, 0.5),
    "wedding": ("elegant-wedding-invitation-cards-printing.png", 0.5, 0.5),
    "wedding-cards": ("elegant-wedding-invitations-premium-design.png", 0.5, 0.5),
    "greeting-cards": ("special-occasion-cards-celebrations.png", 0.5, 0.5),
    "marketing": ("posters-and-flyers-promotional-materials.png", 0.5, 0.5),
    "flyers-digital": ("flyer-printing-digital-offset.png", 0.5, 0.5),
    "flyers-offset": ("flyer-printing-large-quantity.png", 0.5, 0.5),
    "sticker-labels": ("sticker-label-product-packaging.png", 0.5, 0.5),
    "sticker-a3": ("sticker-sheet-a3-printing.png", 0.5, 0.5),
    "birthday-stickers": ("birthday-party-stickers.png", 0.5, 0.5),
    "banners": ("professional-banner-and-display-printing.png", 0.5, 0.5),
    "flex-banner": ("professional-banner-and-display-printing.png", 0.5, 0.5),
    "flex-x-stand": ("flex-banner-with-x-stand.png", 0.5, 0.5),
    "flex-rollup": ("flex-rollup-banner-stand.png", 0.5, 0.5),
    "display-accessories": ("display-accessories-and-stands.png", 0.5, 0.5),
    "books": ("book-binding-and-thesis-printing-services.png", 0.5, 0.5),
    "thesis": ("thesis-hardcover-binding.png", 0.5, 0.5),
    "booklet": ("booklet-printing-saddle-stitch.png", 0.5, 0.5),
    "tape-bind": ("tape-binding-notebooks.png", 0.5, 0.5),
    "press-bind": ("press-binding-notebooks.png", 0.5, 0.5),
    "stamps": ("shinny-rubber-stamps-collection.png", 0.5, 0.5),
    "stamp-s724": ("shinny-s724-handy-stamp.png", 0.5, 0.5),
    "stamp-s824": ("shinny-s824-printer-stamp.png", 0.5, 0.5),
    "stamp-s844": ("shinny-s844-printer-stamp.png", 0.5, 0.5),
    "stamp-e916": ("shinny-e916-stamp.png", 0.5, 0.5),
    "stamp-round": ("round-stamp.jpeg", 0.5, 0.5),
    "stamp-seal": ("personal-seal-embosser-stamp.png", 0.5, 0.5),
    "letterhead": ("professional-office-stationery-letterhead-printing.png", 0.5, 0.5),
    "letterhead-digital": ("letterhead-digital-printing.png", 0.5, 0.5),
    "promo": ("promotional-items-mugs-bags.png", 0.5, 0.5),
    "mug": ("standard-custom-mug-printing.png", 0.5, 0.5),
    "magic-mug": ("magic-heat-reveal-mug.png", 0.5, 0.5),
    "bags": ("specialty-printing-non-woven-bags.png", 0.5, 0.5),
}


def white_border_share(im: Image.Image) -> float:
    """Share of near-white pixels along the outer 3% of the picture."""
    g = im.convert("L")
    w, h = g.size
    b = max(2, int(min(w, h) * 0.03))
    strips = [g.crop((0, 0, w, b)), g.crop((0, h - b, w, h)),
              g.crop((0, 0, b, h)), g.crop((w - b, 0, w, h))]
    total = white = 0
    for s in strips:
        hist = s.histogram()
        total += sum(hist)
        white += sum(hist[238:])
    return white / total


def cutout(im: Image.Image) -> Image.Image:
    rgb = im.convert("RGB")
    # Trim the white margin.
    mask = ImageOps.invert(rgb.convert("L")).point(lambda v: 255 if v > 18 else 0)
    box = mask.getbbox() or (0, 0, *rgb.size)
    item = rgb.crop(box)
    # Fit inside 80% of the frame height, 84% of its width.
    scale = min(W * 0.84 / item.width, H * 0.80 / item.height)
    item = item.resize((max(1, int(item.width * scale)), max(1, int(item.height * scale))),
                       Image.LANCZOS)
    canvas = Image.new("RGB", (W, H), (255, 255, 255))
    canvas.paste(item, ((W - item.width) // 2, (H - item.height) // 2 + int(H * 0.02)))
    return ImageChops.multiply(canvas, Image.new("RGB", (W, H), BACKDROP))


def crop(im: Image.Image, fx: float, fy: float) -> Image.Image:
    return ImageOps.fit(im.convert("RGB"), (W, H), Image.LANCZOS, centering=(fx, fy))


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for name, (src, fx, fy) in IMAGES.items():
        im = Image.open(SRC / src)
        share = white_border_share(im)
        out = cutout(im) if share > 0.80 else crop(im, fx, fy)
        out.save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
        print(f"{name:22s} {'cut-out' if share > 0.80 else 'crop   '} {share:.2f}  {src}")


if __name__ == "__main__":
    main()
