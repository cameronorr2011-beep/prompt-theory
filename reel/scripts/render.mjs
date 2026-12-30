#!/usr/bin/env node
// Render the reel, run the in-render QC audit (every text block reports QC_FAIL on overflow or
// leaving the safe area), and write the master + phone-review copies.
//
//   node scripts/render.mjs --stills 0,40,80,...   -> QC stills into ../out/qc
//   node scripts/render.mjs --master               -> 1080x1920 master
//   node scripts/render.mjs --phone                -> 720x1280 phone review copy
//   node scripts/render.mjs                        -> stills sample + master + phone
//
// Delivery: Remotion renders a near-lossless raw pass (full-range yuvj420p). A short ffmpeg pass
// then writes the delivered file from it: full-range -> TV-range yuv420p, bt709 tags, H.264 High,
// faststart, so the moov atom is at the front and every player/Instagram reads the colours right.
// Needs `ffmpeg` on PATH, or set FFMPEG=/path/to/ffmpeg.
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import { mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const outDir = path.join(root, "..", "out");
const qcDir = path.join(outDir, "qc");
const ffmpeg = process.env.FFMPEG || "ffmpeg";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] ?? "" : null;
};
const has = (name) => args.includes(name);

const stillsArg = flag("--stills");
const doStills = has("--stills") || stillsArg !== null;
const doMaster = has("--master") || (!has("--phone") && !has("--stills") && stillsArg === null);
const doPhone = has("--phone") || (!has("--master") && !has("--stills") && stillsArg === null);

// Frames sampled for visual QC: hook, every item (paid state, toggle off, mid flip, repo settled, caption done), end card.
const defaultStills = [
  2, 18, 30, 44, 64, 92,
  ...[0, 1, 2, 3, 4, 5].flatMap((i) => {
    const s = 96 + i * 128;
    return [s + 1, s + 6, s + 30, s + 42, s + 52, s + 86, s + 118];
  }),
  864 + 8, 864 + 28, 864 + 46, 864 + 80, 973,
];
const stillFrames = stillsArg ? stillsArg.split(",").map((n) => parseInt(n, 10)).filter((n) => Number.isFinite(n)) : defaultStills;

const COLOR_IN = "scale=in_range=full:out_range=tv,format=yuv420p";
const COLOR_TAGS = ["-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"];

function deliver(raw, out, extra) {
  const r = spawnSync(
    ffmpeg,
    ["-v", "error", "-y", "-i", raw, "-vf", COLOR_IN, "-c:v", "libx264", "-preset", "medium", ...extra, ...COLOR_TAGS, "-movflags", "+faststart", out],
    { stdio: "inherit" },
  );
  if (r.error || r.status !== 0) {
    throw new Error(`ffmpeg delivery pass failed (${r.error?.message ?? "exit " + r.status}). Install ffmpeg or set FFMPEG=/path/to/ffmpeg`);
  }
}

await mkdir(qcDir, { recursive: true });

let qcFails = [];
const onBrowserLog = ({ text }) => {
  if (typeof text === "string" && text.startsWith("QC_FAIL")) {
    qcFails.push(text);
    console.log("  " + text);
  }
};

console.log("Bundling…");
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts"), publicDir: path.join(root, "public") });
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id: "Reel", puppeteerInstance: browser });
console.log(`Composition: ${composition.width}x${composition.height} @ ${composition.fps} fps, ${composition.durationInFrames} frames`);

if (doStills) {
  console.log(`Rendering ${stillFrames.length} QC stills…`);
  qcFails = [];
  for (const frame of stillFrames) {
    const output = path.join(qcDir, `f${String(frame).padStart(4, "0")}.jpg`);
    await renderStill({
      composition,
      serveUrl,
      output,
      frame,
      imageFormat: "jpeg",
      jpegQuality: 82,
      puppeteerInstance: browser,
      onBrowserLog,
    });
  }
  const fails = [...new Set(qcFails)];
  console.log(fails.length === 0 ? "QC stills: no QC_FAIL reported." : `QC stills: ${fails.length} QC_FAIL lines.`);
  if (fails.length > 0) process.exitCode = 2;
}

if (doMaster || doPhone) {
  qcFails = [];
  if (doMaster) {
    const outputLocation = path.join(outDir, "prompt_theory_reel_01_master_1080x1920.mp4");
    const rawLocation = path.join(outDir, "_master_raw.mp4");
    console.log("Rendering master 1080x1920…");
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation: rawLocation,
      crf: 15,
      pixelFormat: "yuv420p",
      audioBitrate: "192k",
      imageFormat: "jpeg",
      jpegQuality: 92,
      puppeteerInstance: browser,
      onBrowserLog,
      onProgress: ({ renderedFrames, encodedFrames }) => {
        if (renderedFrames % 120 === 0) console.log(`  master frames: ${renderedFrames}/${composition.durationInFrames} (encoded ${encodedFrames})`);
      },
    });
    console.log("Delivery pass: TV-range yuv420p, crf 17, faststart…");
    deliver(rawLocation, outputLocation, ["-crf", "17", "-profile:v", "high", "-level", "4.2", "-c:a", "copy"]);
    await unlink(rawLocation).catch(() => {});
    console.log("Wrote", outputLocation);
  }
  if (doPhone) {
    const outputLocation = path.join(outDir, "prompt_theory_reel_01_phone_720x1280.mp4");
    const rawLocation = path.join(outDir, "_phone_raw.mp4");
    console.log("Rendering phone copy 720x1280…");
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation: rawLocation,
      crf: 27,
      scale: 2 / 3,
      pixelFormat: "yuv420p",
      audioBitrate: "96k",
      imageFormat: "jpeg",
      jpegQuality: 85,
      puppeteerInstance: browser,
      onBrowserLog,
      onProgress: ({ renderedFrames }) => {
        if (renderedFrames % 240 === 0) console.log(`  phone frames: ${renderedFrames}/${composition.durationInFrames}`);
      },
    });
    console.log("Delivery pass: TV-range yuv420p, crf 20, AAC 128k, faststart…");
    deliver(rawLocation, outputLocation, ["-crf", "20", "-profile:v", "high", "-level", "3.1", "-c:a", "aac", "-b:a", "128k", "-ar", "48000"]);
    await unlink(rawLocation).catch(() => {});
    console.log("Wrote", outputLocation);
  }
  const fails = [...new Set(qcFails)];
  console.log(fails.length === 0 ? "QC during render: no QC_FAIL reported on any frame." : `QC during render: ${fails.length} QC_FAIL lines.`);
  if (fails.length > 0) process.exitCode = 2;
}

await browser.close({ silent: true });
console.log("Done.");
