"""Royal colour grade: warm champagne-gold highlights, rich shadows, soft glow and vignette.
Usage: python royal_grade.py input.jpg output.jpg
Requires: pip install pillow numpy
"""
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageChops, ImageDraw
def royal(src, dst):
    im = Image.open(src).convert('RGB'); w, h = im.size
    im = ImageEnhance.Contrast(im).enhance(1.12)
    im = ImageEnhance.Color(im).enhance(1.12)
    a = np.asarray(im).astype(np.float32) / 255
    lum = (a @ np.array([.299, .587, .114]))[..., None]
    gold = np.array([1.0, .86, .62]); shadow = np.array([.32, .12, .10])
    # split tone: highlights -> champagne gold, shadows -> warm maroon-brown
    a = a * (1 - .5*lum) + a * gold * .5*lum
    a[..., 2] *= .95; a[..., 0] = a[..., 0]*1.03 + .01
    a = a + (shadow - a) * .18 * (1 - lum)**2
    # gentle S-curve
    a = np.clip(a, 0, 1); a = a + .10 * a * (1 - a) * (2*a - 1) * -1 + .06*np.sin(np.pi*a)*(a-.5)
    im = Image.fromarray((np.clip(a, 0, 1)*255).astype(np.uint8))
    glow = im.filter(ImageFilter.GaussianBlur(max(w, h)/90))
    im = Image.blend(im, ImageChops.screen(im, glow), .18)
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).ellipse((-w*.04, h*.0, w*1.04, h*1.0), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(max(w, h)/5))
    edge = Image.blend(im, Image.new('RGB', (w, h), (38, 8, 12)), .82)
    Image.composite(im, edge, m).save(dst, quality=82, optimize=True, progressive=True)

if __name__ == "__main__":
    import sys
    if len(sys.argv) != 3:
        sys.exit("Usage: python royal_grade.py input.jpg output.jpg")
    royal(sys.argv[1], sys.argv[2])
    print("Saved", sys.argv[2])
