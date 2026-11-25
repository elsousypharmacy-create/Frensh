"""Render the ten original Pas de Sousi introduction loops and their WebP posters.

Requires Pillow and FFmpeg with libx264. Run from any working directory.
"""
from math import cos, pi, sin
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont


OUT = Path(__file__).resolve().parents[1] / "a1" / "scenes" / "intro"
WIDTH, HEIGHT, FPS = 576, 324, 18
INK, MINT, GOLD, LILAC, ROSE = "#171b33", "#86e4c0", "#ffc879", "#bdaeff", "#ee8f9d"
PAPER = "#f8efe6"
SCENES = [
    ("nom", 3, "#342c58", "#25233e"),
    ("nationalite", 3, "#184741", "#203746"),
    ("origine", 3, "#4a3b44", "#26243d"),
    ("metier", 3, "#3b385f", "#292542"),
    ("pharmacie", 3, "#244c4d", "#213746"),
    ("age", 3, "#553645", "#302840"),
    ("mariage-enfants", 4, "#49375b", "#2b2843"),
    ("famille", 3, "#3e4752", "#2b2b45"),
    ("loisirs", 3, "#52374f", "#2a2d44"),
    ("musique", 3, "#3d345c", "#262641"),
]
AYA = ("#bd765c", "#322139", "#937bde")
SAM = ("#d49470", "#27283d", "#4ea99f")
KID = ("#d49470", "#332742", "#e3a14f")


def mix(a, b, t):
    a, b = (tuple(bytes.fromhex(s[1:])) for s in (a, b))
    return tuple(round((1 - t) * x + t * y) for x, y in zip(a, b))


def backdrop(light, dark):
    image = Image.new("RGB", (WIDTH, HEIGHT))
    px = image.load()
    for y in range(HEIGHT):
        for x in range(WIDTH):
            distance = ((x - WIDTH * .49) / (WIDTH * .74)) ** 2 + ((y - 102) / 310) ** 2
            px[x, y] = mix(light, dark, min(1, distance))
    d = ImageDraw.Draw(image)
    d.arc((119, -35, 461, 295), 197, 343, fill=mix(light, LILAC, .18), width=1)
    d.arc((100, -54, 480, 313), 197, 343, fill=mix(light, LILAC, .1), width=1)
    for x, y in [(57, 80), (96, 130), (482, 109), (520, 67), (113, 47), (462, 56), (511, 183)]:
        d.ellipse((x - 1, y - 1, x + 1, y + 1), fill=mix(light, PAPER, .48))
    d.ellipse((52, 267, 524, 306), fill=mix(dark, "#151b2e", .53))
    return image


def line(d, points, fill, width):
    width = max(1, round(width))
    d.line(points, fill=fill, width=width, joint="curve")
    r = width / 2
    for x, y in (points[0], points[-1]):
        d.ellipse((x - r, y - r, x + r, y + r), fill=fill)


def actor(d, x, feet, scale, colors, phase, *, look=1, gesture=0, talk=0, coat=False, headset=False):
    skin, hair, top = colors
    top = PAPER if coat else top
    float_y = 2.4 * sin(phase)
    def xy(u, v):
        return x + u * scale, feet + (v + float_y) * scale
    def box(x1, y1, x2, y2):
        return (*xy(x1, y1), *xy(x2, y2))
    def rr(coords, radius, fill):
        d.rounded_rectangle(box(*coords), radius * scale, fill)
    def oval(coords, fill):
        d.ellipse(box(*coords), fill)
    def stroke(points, fill, width):
        line(d, [xy(u, v) for u, v in points], fill, width * scale)
    d.ellipse((x - 54 * scale, feet - 10, x + 54 * scale, feet + 12), fill="#1c2035")
    rr((-34, -65, -4, -8), 14, "#34425b")
    rr((4, -65, 34, -8), 14, "#3c4c67")
    rr((-37, -17, -4, 0), 8, "#222637")
    rr((4, -17, 38, 0), 8, "#222637")
    stroke(((-24 * look, -105), (-43 * look, -72), (-38 * look, -61)), mix(top, INK, .14), 15)
    rr((-41, -121, 41, -47), 22, top)
    oval((-34, -126, 34, -86), top)
    if coat:
        stroke(((0, -106), (0, -50)), "#c9bcca", 2)
        rr((13, -90, 30, -78), 3, "#9acebb")
    rr((-9, -144, 9, -110), 5, mix(skin, hair, .13))
    oval((-36, -190, 36, -123), hair)
    oval((-29, -180, 29, -123), skin)
    oval((-36, -153, -23, -140), skin)
    oval((23, -153, 36, -140), skin)
    d.polygon([xy(u, v) for u, v in [(-32, -159), (-33, -175), (-20, -190), (8, -192),
                (28, -181), (31, -170), (13, -176), (-10, -172), (-21, -158)]], fill=hair)
    blink = cos(phase + .45) > .985
    for eye in (-10 + 3 * look, 11 + 3 * look):
        if blink:
            stroke(((eye - 2, -152), (eye + 2, -152)), INK, 1.7)
        else:
            oval((eye - 2.2, -154, eye + 2.2, -149.6), INK)
    stroke(((look * 3, -149), (look * 6, -143)), mix(skin, hair, .25), 1.6)
    if talk > .35:
        oval((-5 + look * 3, -138, 8 + look * 3, -137 + 7 * talk), "#663348")
    else:
        stroke(((-5 + look * 3, -138), (1 + look * 3, -135), (8 + look * 3, -138)), "#71394b", 1.8)
    hand = (look * (39 + 36 * gesture), -68 - 50 * gesture)
    stroke(((look * 29, -105), (look * 45, -83 - 20 * gesture), hand), mix(top, INK, .1), 15)
    u, v = hand
    oval((u - 7, v - 7, u + 7, v + 7), skin)
    if headset:
        d.arc(box(-35, -194, 35, -131), 180, 360, fill=MINT, width=max(2, round(6 * scale)))
        rr((-39, -166, -26, -137), 5, MINT)
        rr((26, -166, 39, -137), 5, MINT)
    return xy(*hand)


def panel(d, cx, cy, width, height, accent, *, fill="#252842"):
    left, top = cx - width / 2, cy - height / 2
    d.rounded_rectangle((left + 4, top + 6, left + width + 4, top + height + 6), 17, "#1c2035")
    d.rounded_rectangle((left, top, left + width, top + height), 17, fill, outline=accent, width=2)
    return left, top


def sparkle(d, x, y, radius, color):
    d.polygon([(x, y - radius), (x + 2, y - 2), (x + radius, y), (x + 2, y + 2),
               (x, y + radius), (x - 2, y + 2), (x - radius, y), (x - 2, y - 2)], fill=color)


def bubble(d, x, y, accent, phase):
    panel(d, x, y, 64, 36, accent)
    d.polygon([(x - 16, y + 16), (x - 20, y + 25), (x - 4, y + 17)], fill=accent)
    for i in range(3):
        r = 2 + (1 + sin(phase + i)) * .8
        cx = x + 12 * (i - 1)
        d.ellipse((cx - r, y - r, cx + r, y + r), fill=accent)


def flag(d, x, y, w=96):
    h = w * .63
    d.rounded_rectangle((x, y, x + w, y + h), 7, "#201f2b")
    d.rounded_rectangle((x, y, x + w, y + h * .64), 7, "#cc535a")
    d.rectangle((x, y + h / 3, x + w, y + 2 * h / 3), fill=PAPER)
    # Golden eagle emblem, simplified for legibility at card size.
    cx, cy = x + w / 2, y + h / 2
    d.polygon([(cx - 11, cy - 5), (cx - 3, cy - 1), (cx, cy - 7), (cx + 4, cy - 2),
               (cx + 11, cy - 5), (cx + 8, cy + 5), (cx, cy + 7), (cx - 8, cy + 5)], fill="#d39b43")


def rings(d, x, y):
    for dx, dy, color in [(-14, 5, GOLD), (13, -4, "#f4ab70")]:
        d.ellipse((x + dx - 19, y + dy - 19, x + dx + 19, y + dy + 19), outline=color, width=6)
    d.polygon([(x + 13, y - 34), (x + 22, y - 26), (x + 13, y - 18), (x + 4, y - 26)], fill=PAPER)


def sound_note(d, x, y, color, size=14):
    d.ellipse((x - size, y - 3, x, y + size * .41), fill=color)
    line(d, [(x - 2, y + 2), (x - 2, y - size), (x + 6, y - size + 4)], color, 3)


def frame(base, scene, theta):
    image = base.copy()
    d = ImageDraw.Draw(image)
    swell = (1 - cos(theta)) / 2
    pulse = sin(theta)
    swing = .18 + .66 * swell
    if scene == "nom":
        actor(d, 145, 286, .93, AYA, theta, gesture=swing, talk=abs(sin(theta * 2)))
        actor(d, 427, 286, .98, SAM, theta - .5, look=-1, gesture=1 - swing)
        y = 132 + 5 * pulse
        x, y = panel(d, 289, y, 130, 76, LILAC)
        d.ellipse((x + 14, y + 16, x + 43, y + 45), fill=MINT)
        d.ellipse((x + 23, y + 20, x + 34, y + 31), fill=INK)
        d.arc((x + 17, y + 30, x + 39, y + 47), 183, 357, fill=INK, width=3)
        d.text((x + 52, y + 22), "SAM", font=ImageFont.load_default(19), fill=PAPER)
        line(d, [(x + 53, y + 51), (x + 109, y + 51)], LILAC, 2)
        bubble(d, 193, 64, LILAC, theta)
    elif scene == "nationalite":
        actor(d, 121, 285, .92, AYA, theta, gesture=swing, talk=swell)
        actor(d, 456, 285, .91, SAM, theta - .7, look=-1, gesture=.2)
        x, y = 288, 139 + 5 * pulse
        d.ellipse((x - 67, y - 67, x + 67, y + 67), fill="#2d646c", outline=MINT, width=3)
        d.ellipse((x - 28, y - 64, x + 28, y + 64), outline="#70aaa1", width=2)
        for dy in (-25, 0, 25):
            dx = 62 - abs(dy) * .2
            d.line((x - dx, y + dy, x + dx, y + dy), fill="#70aaa1", width=1)
        bias = 12 * pulse
        d.polygon([(x - 46 + bias, y - 26), (x - 20 + bias, y - 41), (x + 11 + bias, y - 30),
                   (x + 7 + bias, y - 5), (x - 11 + bias, y + 4), (x - 20 + bias, y + 28),
                   (x - 33 + bias, y + 13)], fill=MINT)
        bubble(d, 187, 61, MINT, theta)
    elif scene == "origine":
        actor(d, 154, 286, 1, SAM, theta, gesture=swing, talk=swell)
        d.polygon([(278, 251), (366, 127), (453, 251)], fill="#a7765f")
        d.polygon([(366, 127), (401, 251), (453, 251)], fill="#775675")
        d.polygon([(399, 251), (467, 165), (529, 251)], fill="#b48969")
        d.polygon([(467, 165), (492, 251), (529, 251)], fill="#8e6573")
        x, y = panel(d, 401, 97 + 6 * pulse, 137, 91, GOLD)
        flag(d, x + 20, y + 15, 97)
        sparkle(d, 318, 67, 6 + swell * 3, GOLD)
    elif scene == "metier":
        actor(d, 125, 286, .92, AYA, theta, gesture=swing, talk=swell)
        actor(d, 454, 286, .91, SAM, theta - .6, look=-1, gesture=.2)
        y = 148 + 5 * pulse
        panel(d, 289, y, 132, 102, LILAC)
        d.rounded_rectangle((270, y - 28, 308, y + 1), 8, outline=GOLD, width=4)
        d.rounded_rectangle((246, y - 15, 332, y + 32), 9, GOLD)
        line(d, [(250, y + 5), (327, y + 5)], "#c8876b", 2)
        d.rounded_rectangle((282, y, 296, y + 12), 3, "#6b546d")
        bubble(d, 175, 61, LILAC, theta)
    elif scene == "pharmacie":
        d.rounded_rectangle((80, 62, 333, 249), 18, fill="#2d555f", outline="#52867c", width=2)
        for shelf in (125, 192):
            d.rectangle((98, shelf, 312, shelf + 5), fill="#78a69c")
            for i, color in enumerate((PAPER, MINT, GOLD, LILAC, ROSE)):
                x = 107 + i * 39
                y = shelf - (26 + i % 2 * 12)
                d.rounded_rectangle((x, y, x + 23, shelf), 4, fill=color)
                d.rectangle((x + 3, y + 9, x + 20, y + 12), fill="#63888d")
        panel(d, 397, 66, 65, 53, MINT)
        line(d, [(397, 53), (397, 79)], MINT, 8)
        line(d, [(384, 66), (410, 66)], MINT, 8)
        hand_x, hand_y = actor(d, 412, 282, .91, SAM, theta, look=-1, gesture=swing, coat=True)
        d.rounded_rectangle((hand_x - 14, hand_y - 19, hand_x + 14, hand_y - 4), 3, PAPER)
        d.rectangle((hand_x - 12, hand_y - 15, hand_x + 12, hand_y - 11), fill=ROSE)
        d.rounded_rectangle((65, 228, 500, 274), 9, "#b3d7c6")
        d.rectangle((71, 242, 494, 268), fill="#6b9a92")
    elif scene == "age":
        actor(d, 121, 286, .92, AYA, theta, gesture=swing, talk=swell)
        actor(d, 454, 286, .88, SAM, theta - .4, look=-1, gesture=.25)
        x, y = 288, 175 + 6 * pulse
        panel(d, x, y, 127, 100, ROSE)
        d.rounded_rectangle((x - 41, y - 2, x + 41, y + 28), 9, "#dea67b")
        d.rounded_rectangle((x - 43, y - 12, x + 43, y + 8), 8, PAPER)
        for dx in (-23, 0, 23):
            line(d, [(x + dx, y - 11), (x + dx, y - 26)], ROSE, 4)
            d.ellipse((x + dx - 3, y - 37 - swell * 4, x + dx + 4, y - 27), fill=GOLD)
        bubble(d, 177, 62, ROSE, theta)
    elif scene == "mariage-enfants":
        actor(d, 121, 286, .9, AYA, theta, gesture=swing, talk=swell)
        actor(d, 458, 286, .9, SAM, theta - .4, look=-1, gesture=.17)
        focus = 12 * (swell - .5)
        panel(d, 278, 108 + focus, 124, 67, LILAC)
        rings(d, 278, 111 + focus)
        actor(d, 286, 270 - 7 * swell, .54, KID, theta + .4, gesture=.7, look=1)
        bubble(d, 172, 65, LILAC, theta)
    elif scene == "famille":
        panel(d, 288, 65 + 4 * pulse, 98, 67, GOLD)
        rings(d, 288, 69 + 4 * pulse)
        actor(d, 190, 285, .96, AYA, theta, gesture=.64, look=1)
        actor(d, 386, 285, 1, SAM, theta - .4, look=-1, gesture=.65, talk=swell)
        actor(d, 288, 290 - 4 * swell, .61, KID, theta + .4, gesture=swing, look=1)
        sparkle(d, 231, 77, 8, GOLD)
        sparkle(d, 349, 59, 6, LILAC)
    elif scene == "loisirs":
        actor(d, 124, 286, .9, AYA, theta, gesture=swing, talk=swell)
        actor(d, 456, 286, .87, SAM, theta - .5, look=-1, gesture=.36)
        y = 154 + 5 * pulse
        panel(d, 288, y, 135, 105, ROSE)
        d.ellipse((232, y - 24, 291, y + 20), fill="#e8b084")
        for dx, dy, color in [(-13, -9, ROSE), (4, -12, LILAC), (17, -6, MINT), (-8, 9, "#dc676d")]:
            d.ellipse((262 + dx - 4, y + dy - 4, 262 + dx + 4, y + dy + 4), fill=color)
        line(d, [(241, y + 29), (285, y - 25)], PAPER, 4)
        d.ellipse((305, y - 26, 338, y + 14), outline=MINT, width=4)
        for dx in (313, 322, 330):
            d.line((dx, y - 19, dx, y + 8), fill="#60988c")
        line(d, [(321, y + 14), (321, y + 32)], MINT, 5)
        bubble(d, 173, 64, ROSE, theta)
    elif scene == "musique":
        actor(d, 286 + 9 * pulse, 285, 1.15, SAM, theta * 2, gesture=.6 + .24 * pulse,
              headset=True, look=1)
        for x, y, color, shift in [(144, 125, LILAC, 0), (397, 73, MINT, 1.5),
                                     (439, 155, ROSE, 3), (173, 65, GOLD, 4)]:
            sound_note(d, x + 6 * sin(theta + shift), y + 12 * cos(theta + shift), color, 19)
        for x in (135, 155, 175, 401, 421, 441):
            depth = 6 + 13 * (1 + sin(theta * 2 + x)) / 2
            line(d, [(x, 230 - depth), (x, 230 + depth)], LILAC, 3)
    return image


def render():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, seconds, light, dark in SCENES:
        base = backdrop(light, dark)
        frame(base, name, pi / 2).save(OUT / f"{name}.webp", quality=84)
        args = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo",
                "-pix_fmt", "rgb24", "-s", f"{WIDTH}x{HEIGHT}", "-r", str(FPS), "-i", "pipe:0",
                "-an", "-c:v", "libx264", "-profile:v", "baseline", "-pix_fmt", "yuv420p",
                "-preset", "slow", "-crf", "25", "-movflags", "+faststart", str(OUT / f"{name}.mp4")]
        with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
            count = seconds * FPS
            for i in range(count):
                encoder.stdin.write(frame(base, name, 2 * pi * i / count).tobytes())
            encoder.stdin.close()
            if encoder.wait():
                raise RuntimeError(f"FFmpeg failed for {name}")
        print(f"{name}: {seconds}s, {(OUT / (name + '.mp4')).stat().st_size:,} bytes", flush=True)


if __name__ == "__main__":
    render()
