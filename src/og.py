"""OG image + touch icon for The Mic: a chrome mic from above inside its cardioid pattern. No brand marks."""
import os, sys, math
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("MIC_OUT", "/home/claude/mic")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, RED, CHROME, MUTED = (17, 18, 20), (238, 240, 242), (255, 74, 63), (201, 204, 209), (154, 158, 166)


def card(d, cx, cy, R, w=6):
    pts = []
    for a in range(0, 361, 2):
        t = math.radians(a); r = (.5 + .5 * math.cos(t)) * R
        pts.append((cx + math.sin(t) * r, cy - math.cos(t) * r))
    d.polygon(pts, fill=(58, 24, 22)); d.line(pts + [pts[0]], fill=RED, width=w)
    for k in range(1, 5):
        rr = R * k / 4; d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=(52, 55, 60), width=2)
    d.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=CHROME)
    for q in range(-16, 17, 8): d.line([cx - 22, cy + q, cx + 22, cy + q], fill=(107, 112, 121), width=2)


im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
card(d, 905, 330, 250)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 70), "COLD.FYI DEEP DIVE NO. 26", font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
d.text((52, 110), "The", font=T("archivo-black-latin-400-normal", 110), fill=INK)
d.text((52, 250), "Mic", font=T("archivo-black-latin-400-normal", 200), fill=RED)
d.text((60, 500), "CHECK, ONE TWO.", font=T("ibm-plex-mono-latin-600-normal", 26), fill=CHROME)
d.text((60, 548), "MIC.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), BG); card(ImageDraw.Draw(ic), 90, 96, 70, 4); ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
