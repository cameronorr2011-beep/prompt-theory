#!/usr/bin/env python3
"""Convert downloaded product UI screenshots and logos into web-ready assets in reel/public/assets."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]  # chat folder
SRC = ROOT / "assets"
OUT = ROOT / "reel" / "public" / "assets"
(OUT / "ui").mkdir(parents=True, exist_ok=True)
(OUT / "logos").mkdir(parents=True, exist_ok=True)

BG = (13, 15, 21)

def flatten(im: Image.Image, bg=BG) -> Image.Image:
    im = im.convert("RGBA")
    canvas = Image.new("RGBA", im.size, bg + (255,))
    canvas.alpha_composite(im)
    return canvas.convert("RGB")

def to_jpg(src_name: str, dst_name: str, max_w=1400, crop=None, quality=86):
    im = Image.open(SRC / "ui" / src_name)
    if crop:
        l, t, r, b = crop
        w, h = im.size
        im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im = flatten(im)
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(OUT / "ui" / dst_name, "JPEG", quality=quality, optimize=True, progressive=True)
    print(dst_name, im.size)

# Real UI screenshots from each repo's README / assets
to_jpg("invoke_hero.webp", "invoke.jpg", max_w=1400)
if (SRC / "ui" / "comfy_workflow.png").exists():
    to_jpg("comfy_workflow.png", "comfyui.jpg", max_w=1400)
else:
    print("comfyui.jpg kept (no raw ../assets/ui/comfy_workflow.png)")
to_jpg("voicestudio_overview.webp", "voicestudio.jpg", max_w=1400)
to_jpg("vane_screenshot.png", "vane.jpg", max_w=1400)
to_jpg("meetily_home.png", "meetily.jpg", max_w=1400)
to_jpg("handy_model_picker.png", "handy.jpg", max_w=1000)

# Logos (keep transparency where available)
def copy_png(src_name: str, dst_name: str, size=None):
    im = Image.open(SRC / "logos" / src_name).convert("RGBA")
    if size:
        im = im.resize((size, size), Image.LANCZOS)
    im.save(OUT / "logos" / dst_name, "PNG", optimize=True)
    print(dst_name, im.size)

for d, n in [
    ("higgsfield.ai", "paid_higgsfield.png"),
    ("midjourney.com", "paid_midjourney.png"),
    ("elevenlabs.io", "paid_elevenlabs.png"),
    ("perplexity.ai", "paid_perplexity.png"),
    ("otter.ai", "paid_otter.png"),
    ("wisprflow.ai", "paid_wisprflow.png"),
]:
    copy_png(f"fav_{d}.png", n)

copy_png("gh_invoke-ai.png", "repo_invoke.png", 240)
copy_png("gh_Comfy-Org.png", "repo_comfyui.png", 240)
copy_png("voicestudio_logo.png", "repo_voicestudio.png", 240)
copy_png("gh_ItzCrazyKns.png", "repo_vane.png", 240)
copy_png("gh_Zackriya-Solutions.png", "repo_meetily.png", 240)
copy_png("handy_app.png", "repo_handy.png", 240)
copy_png("gh_cjpais.png", "avatar_handy.png", 160)
