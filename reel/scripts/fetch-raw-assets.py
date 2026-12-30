#!/usr/bin/env python3
"""Download the raw product logos and UI screenshots used by the reel into ../assets/{logos,ui}.

Every URL points at an official source (the repo's own README/assets, the GitHub org avatar, or the
site favicon). Run this, then scripts/prepare-assets.py, to rebuild reel/public/assets from scratch.

    python3 scripts/fetch-raw-assets.py && python3 scripts/prepare-assets.py

One raw file (ui/comfy_workflow.png) is a ComfyUI workflow screenshot that is not hosted at a stable
URL, so public/assets/ui/comfyui.jpg is not in this repo. Put any ComfyUI workflow screenshot at
../assets/ui/comfy_workflow.png before running prepare-assets.py; if that raw file is missing, an
existing public/assets/ui/comfyui.jpg is kept.
"""
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parents[2]  # chat folder
SRC = ROOT / "assets"
for sub in ("ui", "logos"):
    (SRC / sub).mkdir(parents=True, exist_ok=True)

UA = {"User-Agent": "Mozilla/5.0 (prompt-theory-reel asset fetch)"}

UI = {
    "invoke_hero.webp": "https://raw.githubusercontent.com/invoke-ai/InvokeAI/main/.github/readme/hero.webp",
    "voicestudio_overview.webp": "https://raw.githubusercontent.com/debpalash/VoiceStudio/main/docs/media/electron/overview.webp",
    "vane_screenshot.png": "https://raw.githubusercontent.com/ItzCrazyKns/Vane/master/.assets/vane-screenshot.png",
    "meetily_home.png": "https://raw.githubusercontent.com/Zackriya-Solutions/meetily/main/docs/home.png",
    "handy_model_picker.png": "https://raw.githubusercontent.com/cjpais/Handy/main/public/release-notes/0.10.0/model-picker.png",
}

FAVICONS = ["higgsfield.ai", "midjourney.com", "elevenlabs.io", "perplexity.ai", "otter.ai", "wisprflow.ai"]
GH_ORGS = ["invoke-ai", "Comfy-Org", "ItzCrazyKns", "Zackriya-Solutions", "cjpais", "debpalash"]

LOGOS = {
    **{f"fav_{d}.png": f"https://www.google.com/s2/favicons?domain={d}&sz=128" for d in FAVICONS},
    **{f"gh_{o}.png": f"https://github.com/{o}.png?size=240" for o in GH_ORGS},
    "handy_app.png": "https://github.com/cjpais/Handy/raw/main/src-tauri/icons/128x128@2x.png",
    "voicestudio_logo.png": "https://raw.githubusercontent.com/debpalash/VoiceStudio/main/docs/logo.png",
}


def get(url: str, dst: Path) -> None:
    if dst.exists() and dst.stat().st_size > 0:
        print("have   ", dst.relative_to(SRC), dst.stat().st_size)
        return
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    if not data:
        raise SystemExit(f"empty download: {url}")
    dst.write_bytes(data)
    print("fetched", dst.relative_to(SRC), len(data))


if __name__ == "__main__":
    for name, url in UI.items():
        get(url, SRC / "ui" / name)
    for name, url in LOGOS.items():
        get(url, SRC / "logos" / name)
    print("raw assets ready in", SRC)
