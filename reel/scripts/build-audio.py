#!/usr/bin/env python3
"""Build the 32.8 s audio bed from the trending Instagram Reels sound 'Aura Farming' (Mustafa Saboori).

Source: public Instagram Reel audio clip (28.96 s) grabbed with yt-dlp from a Reel that uses the
sound (music video: https://www.instagram.com/reel/Dfl9PqhSMPP/ , audio page 1803017030846726).
The clip has a quiet 15 s intro and a full-energy groove from ~15.3 s. The reel is cut to the
groove: the last 6 bars (beat 28 = 15.30 s to beat 52 = 28.05 s, 12.75 s at 112.9 BPM) play twice,
then 7.30 s more, so every cut lands on music and the 32.8 s runtime is filled.
"""
from pathlib import Path
import subprocess
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "audio" / "audio_aura1.m4a"
OUT_DIR = ROOT / "reel" / "public" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)
WAV = ROOT / "audio" / "aura1_48k.wav"

subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(SRC), "-ar", "48000", "-ac", "2", str(WAV)], check=True)
x, sr = sf.read(WAV)
x = x.astype(np.float32)

START = 15.30          # beat 28, start of the full-energy groove
LOOP_END = 28.05       # beat 52 = start of a bar (24 beats later)
TOTAL = 32.80          # 984 frames at 30 fps

a, b = int(START * sr), int(LOOP_END * sr)
seg1 = x[a:b]
seg2 = x[a:b]
tail_end = int((START + (TOTAL - 2 * (LOOP_END - START))) * sr)
seg3 = x[a:tail_end]

def seam(left, right, ms=12):
    """Short equal-power crossfade so loop seams do not click."""
    n = int(sr * ms / 1000)
    t = np.linspace(0, np.pi / 2, n, dtype=np.float32)[:, None]
    out = np.concatenate([left[:-n], left[-n:] * np.cos(t) + right[:n] * np.sin(t), right[n:]])
    return out

mix = seam(seg1, seg2)
mix = seam(mix, seg3)
mix = mix[: int(TOTAL * sr)]

# 8 ms fade-in, 550 ms fade-out at the end of the reel
fi = int(0.008 * sr)
mix[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)[:, None]
fo = int(0.55 * sr)
mix[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]

raw_wav = OUT_DIR / "aura_farming_edit_raw.wav"
sf.write(raw_wav, mix, sr, subtype="PCM_16")
# Loudness-normalise to about -14 LUFS (Instagram / Reels target) with a true-peak ceiling
m4a = OUT_DIR / "aura_farming_edit.m4a"
subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-i", str(raw_wav),
    "-af", "loudnorm=I=-14:TP=-1.2:LRA=7",
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", str(m4a),
], check=True)
raw_wav.unlink()
print("wrote", m4a, "duration", round(len(mix) / sr, 3))
