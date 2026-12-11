#!/usr/bin/env python3
"""Turn single-coaster engraving files into shop preview images.

Input: a folder of 1-up engraving PNGs (the same files you load in
LaserGRBL: black = burn/frost, white = untouched), named
    <design-id>-birch.png   and/or   <design-id>-slate.png
e.g. mobile-bay-birch.png, santas-gulf-coast-stop-slate.png
(design ids are listed in assets/store-config.js)

Output: images/designs/<design-id>-<material>.webp, 600 x 600, showing the
engraving on birch (burned brown on wood) or slate (frosted white on dark
stone), cropped to the round face. The shop page draws the black-sparkle or
dark-brown ring around birch previews itself, so one file serves both rings.

A thin 95 mm cut-guide circle at the edge of a birch file is detected and the
preview is cropped to the 92 mm the collar leaves visible. Usage:
    pip install pillow numpy
    python3 tools/make_previews.py path/to/engraving/folder
"""
import sys, re
from pathlib import Path
import numpy as np
from PIL import Image

SIZE = 600
OUT = Path(__file__).resolve().parent.parent / "images" / "designs"
NAME = re.compile(r"^([a-z0-9-]+)-(birch|slate)$")


def face_crop(g):
    """Return (cx, cy, r) of the art face, excluding a thin cut ring if present."""
    h, w = g.shape
    dark = g < 128
    ys, xs = np.nonzero(dark)
    if len(xs) == 0:
        return w / 2, h / 2, min(w, h) / 2
    cx, cy = w / 2, h / 2
    rr = np.hypot(xs - cx, ys - cy)
    R = np.percentile(rr, 99.95)
    # Is the outermost dark band a thin full circle (a cut guide)?
    band = 0.012 * R + 2
    on_ring = rr > R - band
    ang = np.arctan2(ys[on_ring] - cy, xs[on_ring] - cx)
    coverage = len(np.unique(np.round(ang * 90))) / (2 * np.pi * 90)
    if coverage > 0.8:
        # Cut guide found: show what the collar opening shows (92 mm of the 95 mm disc).
        R = (R - band / 2) * 92.0 / 95.0
    else:
        # No guide (e.g. slate files): art plus a margin of bare stone.
        R = rr.max() * 1.06
    return cx, cy, min(R, min(w, h) / 2)


def wood(n, rng):
    y, x = np.mgrid[0:n, 0:n].astype(np.float32)
    grain = np.sin((x * 0.9 + 6 * np.sin(y / 37.0)) / 5.5) * 0.5 + 0.5
    base = np.array([229, 203, 154], np.float32)
    tone = base[None, None, :] * (0.95 + 0.05 * grain[..., None])
    tone += rng.normal(0, 2.0, (n, n, 1))
    return tone


def render(path, material):
    g = np.asarray(Image.open(path).convert("L"), np.float32)
    cx, cy, r = face_crop(g)
    box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
    g = np.asarray(Image.fromarray(g.astype(np.uint8)).crop(box).resize((SIZE, SIZE), Image.LANCZOS), np.float32)
    e = (255.0 - g) / 255.0                       # engrave amount 0..1
    rng = np.random.default_rng(1)
    if material == "birch":
        base = wood(SIZE, rng)
        burn = np.array([74, 44, 22], np.float32)
        img = base * (1 - e[..., None] * 0.92) + burn * (e[..., None] * 0.92)
    else:
        y, x = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32)
        light = 1 - 0.18 * np.hypot(x - SIZE * 0.35, y - SIZE * 0.3) / SIZE
        base = np.array([36, 39, 43], np.float32)[None, None, :] * light[..., None]
        base += rng.normal(0, 3.0, (SIZE, SIZE, 1))
        frost = np.array([232, 230, 224], np.float32)
        img = base + (frost - base) * (e[..., None] ** 0.9)
    img = np.clip(img, 0, 255).astype(np.uint8)
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    mask = (np.hypot(xx - SIZE / 2 + 0.5, yy - SIZE / 2 + 0.5) <= SIZE / 2).astype(np.uint8) * 255
    out = Image.fromarray(img).convert("RGBA")
    out.putalpha(Image.fromarray(mask))
    return out


def main(folder):
    OUT.mkdir(parents=True, exist_ok=True)
    files = sorted(Path(folder).glob("*.png"))
    done = 0
    for f in files:
        m = NAME.match(f.stem.lower())
        if not m:
            print(f"skip {f.name}: name it <design-id>-birch.png or <design-id>-slate.png")
            continue
        did, mat = m.groups()
        dest = OUT / f"{did}-{mat}.webp"
        render(f, mat).save(dest, "WEBP", quality=82, method=6)
        print(f"{f.name} -> {dest.relative_to(OUT.parent.parent)} ({dest.stat().st_size // 1024} KB)")
        done += 1
    print(f"{done} preview(s) written")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
