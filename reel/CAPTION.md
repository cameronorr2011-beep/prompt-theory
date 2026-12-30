# Prompt Theory Reel 01 — caption + REPO reply

Ready to paste with `out/prompt_theory_reel_01_master_1080x1920.mp4`.

## Instagram caption

```text
Your AI subscriptions add up to ~$193/mo. These 6 free open-source repos do the same jobs. 👇

Midjourney Pro $60 → InvokeAI
Higgsfield Plus $59 → ComfyUI
ElevenLabs Creator $22 → VoiceStudio
Perplexity Pro $20 → Vane (formerly Perplexica)
Otter.ai Pro $16.99 → Meetily
Wispr Flow Pro $15 → Handy

Prices: US list prices per month (Otter.ai Pro at the yearly-billing rate), checked 30 Dec 2026. Stars: live from GitHub, 30 Dec 2026. Not affiliated with any tool listed.
🎵 Audio: "Aura Farming" — Mustafa Saboori
#opensource #aitools #selfhosted #claudecode #aiagents

Comment REPO and I'll send you all 6
```

Notes for Cameron:
- The caption is 603 characters (limit 2,200) and ends with the line "Comment REPO and I'll send you all 6".
- Audio: the reel carries the "Aura Farming" edit in its own audio track, so it plays as-is. If you want the native Instagram sound attached (for the audio page and reach), pick "Aura Farming — Mustafa Saboori" in the Reels audio picker before posting; the sound is layered under the reel. Business accounts see a smaller music library; if the sound is not listed, post with the audio already in the file.
- Otter.ai Pro is $16.99/mo when billed yearly ($29.99/mo billed monthly). The on-screen card says "billed yearly". The other five prices are monthly-billing prices.

## Reply text for the "REPO" comment

```text
Here you go — all 6 free repos, what each one does, and how to install it 👇

1. InvokeAI (replaces Midjourney Pro, $60/mo)
Open-source AI image generator with a canvas, layers and inpainting. Runs on your own GPU.
Install: download the launcher at invoke.ai/download (Windows .exe, macOS .dmg, Linux AppImage) or grab a release from github.com/invoke-ai/InvokeAI
Apache-2.0 · 29,531 stars

2. ComfyUI (replaces Higgsfield Plus, $59/mo)
Node-based image + video generation. Build a workflow once, then reuse it. Local models, no credits.
Install: desktop app at comfy.org/download, or: pip install comfy-cli && comfy install
GPL-3.0 · 153,973 stars · github.com/Comfy-Org/ComfyUI

3. VoiceStudio (replaces ElevenLabs Creator, $22/mo)
Clones voices and generates speech on your own computer.
Install (macOS/Linux): curl -fsSL https://voicestudio.sh/install | sh
or Homebrew: brew tap debpalash/tap && brew install --cask debpalash/tap/voicestudio
Windows/Linux builds: github.com/debpalash/VoiceStudio/releases
AGPL-3.0 · 138,326 stars

4. Vane (replaces Perplexity Pro, $20/mo)
AI answers with cited sources. Formerly Perplexica.
Install with Docker: docker run -d -p 3000:3000 -v vane-data:/home/vane/data --name vane itzcrazykns1337/vane:latest
Then open http://localhost:3000
MIT · 38,729 stars · github.com/ItzCrazyKns/Vane

5. Meetily (replaces Otter.ai Pro, $16.99/mo billed yearly)
Records and transcribes meetings, then summarizes them. Locally, with local models.
Install: Windows .exe / macOS .dmg from github.com/Zackriya-Solutions/meetily/releases
Linux: curl -fsSL https://raw.githubusercontent.com/Zackriya-Solutions/meetily/main/scripts/install-linux.sh | sh
MIT · 33,867 stars

6. Handy (replaces Wispr Flow Pro, $15/mo)
Offline dictation: hold a hotkey, talk, text types into any app.
Install: downloadable builds at handy.computer, or: brew install --cask handy · winget install cjpais.Handy · sudo apt install ./Handy_*.deb
MIT · 44,388 stars · github.com/cjpais/Handy

Total replaced: $192.99/mo. Prices are US list prices per month, checked 30 Dec 2026; star counts from GitHub on 30 Dec 2026. Every repo is free to self-host.
```

## Verified facts (30 Dec 2026)

| # | Paid tool (plan) | Price/mo | Free repo | Stars | License |
|---|---|---|---|---|---|
| 1 | Midjourney Pro (monthly) | $60.00 | invoke-ai/InvokeAI | 29,531 | Apache-2.0 |
| 2 | Higgsfield Plus (monthly) | $59.00 | Comfy-Org/ComfyUI | 153,973 | GPL-3.0 |
| 3 | ElevenLabs Creator (monthly) | $22.00 | debpalash/VoiceStudio | 138,326 | AGPL-3.0 |
| 4 | Perplexity Pro (monthly) | $20.00 | ItzCrazyKns/Vane | 38,729 | MIT |
| 5 | Otter.ai Pro (yearly billing, shown as /mo) | $16.99 | Zackriya-Solutions/meetily | 33,867 | MIT |
| 6 | Wispr Flow Pro (monthly) | $15.00 | cjpais/Handy | 44,388 | MIT |
| | **Total** | **$192.99** | | | |

Sources: docs.midjourney.com (Standard $30 / Pro $60), higgsfield.ai/pricing ($59 Plus monthly), elevenlabs.io/pricing ($22 Creator monthly), Perplexity pricing pages ($20 Pro monthly), otter.ai/pricing ($16.99/mo Pro billed yearly; $29.99 if billed monthly), wisprflow.ai/pricing ($15 Pro monthly). Stars pulled by `scripts/fetch-repos.mjs` into `src/repos.live.json` (2026-12-30T21:08:59Z).

Audio: "Aura Farming" by Mustafa Saboori — trending Reels sound (111 BPM, audio page 1803017030846726). 32.8 s edit built by `scripts/build-audio.py`; loudness -14.1 LUFS. The source audio is not committed to the repo.
