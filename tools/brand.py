# Erzeugt alle Marken- und Bildmedien für Approxon (eigene Werke):
# - Wortbildmarke (SVG, PNG), Bildzeichen/Favicon (SVG, PNG)
# - Bewegungsmarke (MP4 + WebM + Poster)
# - Bild "Teilchenspuren" (WebP + JPG)
import math, os, random, subprocess, shutil, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "web", "public", "media")
os.makedirs(OUT, exist_ok=True)
BUILD = tempfile.mkdtemp(prefix="approxon-brand-")

# Space Grotesk 600 (SemiBold) aus der im Projekt vorhandenen Variable-Font
# extrahieren, statt eine separate statische TTF-Datei vorauszusetzen.
_VARFONT = os.path.join(
    HERE, "..", "web", "node_modules", "@fontsource-variable", "space-grotesk",
    "files", "space-grotesk-latin-wght-normal.woff2",
)
_vf = TTFont(_VARFONT)
_vf.flavor = None
FONT = os.path.join(BUILD, "SpaceGrotesk-600.ttf")
instancer.instantiateVariableFont(_vf, {"wght": 600}).save(FONT)

# Eine einzige Markenfarbe (Butter-Gelb) statt Türkis-Violett-Verlauf.
# Schwarz/Creme entsprechen exakt den Website-Tokens (styles.css --bg/--text).
ACCENT = (240, 220, 140)   # #F0DC8C
TEAL = ACCENT
VIOLET = ACCENT
BG = (15, 14, 12)          # #0F0E0C
TEXT = (237, 232, 223)     # #EDE8DF

def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))

def hexc(c):
    return "#%02x%02x%02x" % c

# ---------- Geometrie des Bildzeichens (viewBox 0 0 64 64) ----------
def wave(cy, n=64, x0=8.0, x1=50.0, amp=6.0):
    pts = []
    for i in range(n + 1):
        t = i / n
        pts.append((x0 + (x1 - x0) * t, cy - amp * math.sin(2 * math.pi * t)))
    return pts

UPPER = wave(25)
LOWER = wave(41)
DOT = (55.5, 25.0)
DOT_R = 5.0

def path_d(pts):
    return "M" + " L".join("%.2f %.2f" % p for p in pts)

def symbol_svg_inner(gid="g"):
    return (
        '<defs><linearGradient id="%s" x1="8" y1="0" x2="56" y2="0" gradientUnits="userSpaceOnUse">'
        '<stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient></defs>'
        '<path d="%s" fill="none" stroke="url(#%s)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        '<path d="%s" fill="none" stroke="url(#%s)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s"/>'
    ) % (gid, hexc(TEAL), hexc(VIOLET), path_d(UPPER), gid, path_d(LOWER), gid, DOT[0], DOT[1], DOT_R, hexc(VIOLET))

def write(name, content):
    with open(os.path.join(OUT, name), "w") as f:
        f.write(content)

# Bildzeichen
write("approxon-bildzeichen.svg",
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Approxon Bildzeichen">'
      + symbol_svg_inner() + "</svg>")
# Favicon mit Hintergrund
write("favicon.svg",
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="%s"/>' % hexc(BG)
      + symbol_svg_inner() + "</svg>")

# ---------- Wortmarke als Pfade ----------
font = TTFont(FONT)
gs = font.getGlyphSet()
cmap = font.getBestCmap()
upm = font["head"].unitsPerEm

def text_paths(text, size, x, baseline, tracking=-0.01):
    scale = size / upm
    d_all = []
    cursor = x
    for ch in text:
        gname = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tpen = TransformPen(pen, (scale, 0, 0, -scale, cursor, baseline))
        gs[gname].draw(tpen)
        d_all.append(pen.getCommands())
        cursor += gs[gname].width * scale + tracking * size
    return " ".join(d_all), cursor

WORD = "approxon"
d, end_x = text_paths(WORD, 40, 74, 44)
W = math.ceil(end_x + 6)
write("approxon-wortbildmarke.svg",
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d 64" role="img" aria-label="Approxon">' % W
      + symbol_svg_inner() + '<path d="%s" fill="%s"/></svg>' % (d, hexc(TEXT)))
write("approxon-wortbildmarke-hell.svg",
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d 64" role="img" aria-label="Approxon">' % W
      + symbol_svg_inner() + '<path d="%s" fill="%s"/></svg>' % (d, hexc(BG)))

# ---------- Raster-Renderer (für PNG + Video) ----------
def draw_wave(draw, pts, s, ox, oy, width, progress=1.0, c0=TEAL, c1=VIOLET):
    n = len(pts) - 1
    last = int(n * progress)
    for i in range(last):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        col = lerp(c0, c1, (x0 - 8) / 48)
        draw.line([(ox + x0 * s, oy + y0 * s), (ox + x1 * s, oy + y1 * s)], fill=col, width=int(width * s))
        r = width * s / 2
        draw.ellipse([ox + x1 * s - r, oy + y1 * s - r, ox + x1 * s + r, oy + y1 * s + r], fill=col)
    if last > 0:
        x0, y0 = pts[0]
        r = width * s / 2
        draw.ellipse([ox + x0 * s - r, oy + y0 * s - r, ox + x0 * s + r, oy + y0 * s + r], fill=c0)

def render_symbol(img, s, ox, oy, p_up=1.0, p_lo=1.0, dot=1.0):
    dr = ImageDraw.Draw(img)
    draw_wave(dr, UPPER, s, ox, oy, 5, p_up)
    draw_wave(dr, LOWER, s, ox, oy, 5, p_lo)
    if dot > 0:
        r = DOT_R * s * dot
        cx, cy = ox + DOT[0] * s, oy + DOT[1] * s
        dr.ellipse([cx - r, cy - r, cx + r, cy + r], fill=VIOLET)

# PNG-Version des Bildzeichens (z. B. für Social-Media/Apple-Touch-Icon)
SS = 4
img = Image.new("RGB", (512 * SS, 512 * SS), BG)
render_symbol(img, 8 * SS, 0, 0)
img.resize((512, 512), Image.LANCZOS).save(os.path.join(OUT, "approxon-bildzeichen-512.png"))
img.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "apple-touch-icon.png"))

# ---------- Bewegungsmarke (Video) ----------
VW, VH, FPS, FRAMES = 1280, 720, 30, 96
pil_font = ImageFont.truetype(FONT, 120 * 2)
frames_dir = os.path.join(BUILD, "frames")
shutil.rmtree(frames_dir, ignore_errors=True)
os.makedirs(frames_dir)

def ease_out(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3

def ease_back(t):
    t = max(0.0, min(1.0, t))
    c1, c3 = 1.70158, 2.70158
    return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2

letter_w = [pil_font.getlength(ch) for ch in WORD]
word_w = sum(letter_w)
sym_scale = 4.2 * 2
sym_w = 64 * sym_scale
gap = 40 * 2
total_w = sym_w + gap + word_w
ox = (VW * 2 - total_w) / 2
oy = (VH * 2 - 64 * sym_scale) / 2
text_x0 = ox + sym_w + gap
ascent, descent = pil_font.getmetrics()
text_y = VH - (ascent * 0.72) + 18

for f in range(FRAMES):
    canvas = Image.new("RGB", (VW * 2, VH * 2), BG)
    p_up = ease_out(f / 26)
    p_lo = ease_out((f - 8) / 26)
    dot = ease_back((f - 30) / 12)
    glow = Image.new("RGB", canvas.size, (0, 0, 0))
    render_symbol(glow, sym_scale, ox, oy, p_up, p_lo, max(0.0, dot))
    glow = glow.filter(ImageFilter.GaussianBlur(28))
    canvas = Image.blend(canvas, glow, 0.35)
    render_symbol(canvas, sym_scale, ox, oy, p_up, p_lo, max(0.0, dot))
    dr = ImageDraw.Draw(canvas)
    x = text_x0
    for i, ch in enumerate(WORD):
        t = ease_out((f - 38 - i * 3) / 14)
        if t > 0:
            col = lerp(BG, TEXT, t)
            dr.text((x, text_y + (1 - t) * 40), ch, font=pil_font, fill=col)
        x += letter_w[i]
    canvas.resize((VW, VH), Image.LANCZOS).save(os.path.join(frames_dir, "f%03d.png" % f))

subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", frames_dir + "/f%03d.png",
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "veryfast", "-crf", "20", "-movflags", "+faststart",
                os.path.join(OUT, "approxon-bewegungsmarke.mp4")], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", frames_dir + "/f%03d.png",
                "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "36", "-row-mt", "1",
                os.path.join(OUT, "approxon-bewegungsmarke.webm")], check=True)
poster_path = os.path.join(BUILD, "poster.png")
shutil.copy(os.path.join(frames_dir, "f%03d.png" % (FRAMES - 1)), poster_path)
Image.open(poster_path).save(os.path.join(OUT, "approxon-bewegungsmarke-poster.webp"), quality=85)
Image.open(poster_path).convert("RGB").resize((1200, 675), Image.LANCZOS).save(os.path.join(OUT, "og-image.png"))

# ---------- Bild: Teilchenspuren (Blasenkammer-Stil, prozedural) ----------
random.seed(7)
IW, IH = 1600, 900
art = Image.new("RGB", (IW * 2, IH * 2), BG)
layer = Image.new("RGB", art.size, (0, 0, 0))
ld = ImageDraw.Draw(layer)
origin = (IW * 0.38 * 2, IH * 0.55 * 2)
for k in range(46):
    ang = random.uniform(0, 2 * math.pi)
    speed = random.uniform(6, 16)
    curv = random.choice([-1, 1]) * random.uniform(0.004, 0.03)
    decay = random.uniform(0.992, 0.999)
    x, y = origin
    col = lerp(TEAL, VIOLET, random.random())
    width = random.choice([2, 3, 4, 5])
    pts = [(x, y)]
    for step in range(random.randint(120, 420)):
        ang += curv
        curv *= 1.004
        speed *= decay
        x += math.cos(ang) * speed
        y += math.sin(ang) * speed
        pts.append((x, y))
        if speed < 1.2:
            break
    ld.line(pts, fill=col, width=width, joint="curve")
glow = layer.filter(ImageFilter.GaussianBlur(14))
art = Image.blend(art, glow, 0.5)
art = Image.composite(layer, art, layer.convert("L").point(lambda v: 255 if v > 30 else 0))
ad = ImageDraw.Draw(art)
r = 14
ad.ellipse([origin[0] - r, origin[1] - r, origin[0] + r, origin[1] + r], fill=TEXT)
art = art.resize((IW, IH), Image.LANCZOS)
art.save(os.path.join(OUT, "teilchenspuren.webp"), quality=84)
art.save(os.path.join(OUT, "teilchenspuren.jpg"), quality=86)
print("done", W)
