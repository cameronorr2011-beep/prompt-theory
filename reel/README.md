# Prompt Theory — Instagram Reel 01

"$193/mo of AI subscriptions → 6 free open-source repos."

- Format: 9:16, 1080x1920, 30 fps, 32.8 s (984 frames)
- Built with Remotion 4 (React 19, TypeScript)
- Output: `out/prompt_theory_reel_01_master_1080x1920.mp4` (master) and `out/prompt_theory_reel_01_phone_720x1280.mp4` (phone review copy) — both live outside this folder, in `../out/`. Rendered files are not committed.
- Caption + "REPO" reply text: `CAPTION.md` (caption is 603 characters and ends with "Comment REPO and I'll send you all 6").

## Storyboard

| Time | Beat |
|---|---|
| 0.0–3.2 s | Hook. Giant "~$193/mo" bill toggles OFF, strike-through, "6 FREE REPOS" stamp, 6 repo logos. Caption: "AI tools add up fast." → "Toggle them OFF. 6 free repos do the same job." |
| 3.2 s | Header appears with the running total "~$192.99/mo" and a 6-segment progress bar. |
| 4.27 s per item × 6 | Paid card (logo, name, plan, monthly price, toggle ON from the first frame) → toggle flips OFF → card flips to the free repo (owner/repo, star count, real UI screenshot, license, "runs on your own machine", "Replaces X", "$price/mo → $0"). Running total counts down: 192.99 → 132.99 → 73.99 → 51.99 → 31.99 → 15.00 → 0.00. Word-by-word caption under the card. |
| 28.8–32.8 s | End card. "ALL 6 REPLACED. $193/mo → $0/mo", 2×3 grid of the 6 repos, "Comment REPO" button, "I'll send you all 6 + install steps". |

Prices are per month in USD; Otter.ai Pro is shown at its yearly-billing rate ($16.99/mo, $29.99 if billed monthly). The 6 pairings are real and verified on 30 Dec 2026 (see `src/repos.live.json` and `CAPTION.md` for prices, sources and install steps).

## Run it

```bash
npm install
node scripts/fetch-repos.mjs          # refresh live star counts -> src/repos.live.json
python3 scripts/fetch-raw-assets.py   # download raw logos + UI screenshots -> ../assets (official sources)
python3 scripts/prepare-assets.py     # crop/compress them -> public/assets
```

Assets: all 13 logos and 5 of the 6 UI screenshots (InvokeAI, VoiceStudio, Vane, Meetily, Handy) are downloaded from their official repos/site by `fetch-raw-assets.py`; those URLs were checked byte-for-byte against the raw files used for the final render. The 6th screenshot, `public/assets/ui/comfyui.jpg` (a ComfyUI workflow capture), is **not** in this repo: it was taken from the ComfyUI interface and has no stable public URL. To rebuild locally, drop any ComfyUI workflow screenshot at `../assets/ui/comfy_workflow.png` and run `prepare-assets.py`; it writes `public/assets/ui/comfyui.jpg`. The rendered MP4 is the reference for the exact crop.

Audio: `public/audio/aura_farming_edit.m4a` is a 32.8 s edit of the trending Reels sound "Aura Farming" by Mustafa Saboori (credit in caption). The source clip is copyrighted, so it is **not** committed. `scripts/build-audio.py` rebuilds the edit from a clip placed at `../audio/audio_aura1.m4a` (any public reel using the sound; the script documents the exact source used).

### Render

Needs `ffmpeg` on PATH (or set `FFMPEG=/path/to/ffmpeg`). `render.mjs` renders a near-lossless Remotion pass, then runs a short ffmpeg delivery pass that writes the final file: full-range → TV-range yuv420p, bt709 tags, H.264 High, faststart. A rebuild reproduces the delivered files:

- master: crf 17, preset medium, level 4.2, audio copied (AAC 192k, -14.1 LUFS, TP -3.0 dBTP) → ~18.6 MB
- phone copy: 720x1280, crf 20, level 3.1, AAC 128k → ~4.3 MB

```bash
node scripts/render.mjs --stills            # QC stills into ../out/qc + layout audit
node scripts/render.mjs --stills 18,64,214  # pick frames
node scripts/render.mjs --master --phone    # final renders into ../out
```

Exits with code 2 if the layout audit reports any `QC_FAIL`.

## Layout audit (recursive QC)

`src/components/Qc.tsx` exposes `FitText` (single-line text) and `QcBox` (wrapping containers). On every rendered frame they measure their own layout box (offset chain relative to `[data-reel-root]`, so CSS transforms from pop animations do not distort the measurement) and log `QC_FAIL [id] "text" reason` when:

- text is wider than its `maxWidth` (single-line overflow),
- a container's `scrollWidth` exceeds its `clientWidth` (wrapping overflow),
- the box leaves the safe area `x 36..1044`, `y 104..1570` (top 104 / bottom 350 px are covered by the Instagram UI on a Reel).

`scripts/render.mjs` collects those browser logs during stills and during the video render. The stills sample also includes the first frame of every paid card (toggle visible check), the toggle-off frame, mid flip, settled repo card and caption-done frame.

Caption size is chosen by `fitCaptionSize()` in `src/components/WordCaption.tsx`: it measures every caption with canvas text metrics and picks the largest size (≤ 78 px) where every caption fits in at most 2 lines.

Freeze check on the encoded master (`ffmpeg -vf freezedetect=n=0.003:d=0.45`): one 0.47 s soft hold remains at ~10.9 s (end of item 2); everything else moves (the repo screenshot has a slow push-in, the header total ticks, captions animate).

## Source map

- `src/data.ts` — the 6 items (paid tool, price, repo, stars, license, replaces, screenshot, caption words), timing constants, running totals.
- `src/Reel.tsx` — timeline: `Background` + Hook + 6 × `ItemScene` + `EndCard` + `Header` + `Audio`.
- `src/components/Hook.tsx` — first 3.2 s (total is derived from the item prices).
- `src/components/ItemScene.tsx` — card flip, caption, savings ticker.
- `src/components/PaidFace.tsx` / `RepoFace.tsx` — front and back of the card.
- `src/components/Toggle.tsx` — the iOS-style switch.
- `src/components/Header.tsx` — brand, running total pill (red → lime at $0), progress bar.
- `src/components/EndCard.tsx` — end grid + "Comment REPO".
- `src/components/Background.tsx` — dark gradient mesh, dot grid, diagonal stripes, grain, glow.
- `src/components/WordCaption.tsx`, `BrandRow.tsx`, `Qc.tsx`, `src/theme.ts` — caption, brand row, audit, colours/fonts.
- `src/repos.live.json` — raw GitHub API numbers fetched by `scripts/fetch-repos.mjs`.
- `scripts/fetch-raw-assets.py` — downloads the raw logos + UI screenshots from official sources into `../assets`.
- `scripts/prepare-assets.py` — turns raw screenshots/logos into `public/assets`.
- `scripts/build-audio.py` — builds the 32.8 s audio edit (-14 LUFS) from the source clip.
- `scripts/render.mjs` — bundle, stills, master + phone render, ffmpeg delivery pass, QC log collection.
- `scripts/run-with-libs.sh` — Linux-only helper: this build VM had no Chrome system libraries, so they were unpacked into `../sysroot` (helper script not in this repo) and this wrapper sets `LD_LIBRARY_PATH` + `FONTCONFIG_FILE` before running Remotion. Not needed on a normal desktop.

## Fonts and licences

Anton, Inter, JetBrains Mono via `@fontsource` (SIL OFL 1.1). Product logos and UI screenshots remain the property of their owners and are used for identification/comparison. The reel is not affiliated with any tool shown.
