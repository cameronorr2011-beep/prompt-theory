#!/usr/bin/env node
// Pull live GitHub metadata for the 6 open-source repos used in reel 01 and write src/repos.live.json.
// Run: node scripts/fetch-repos.mjs
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const REPOS = [
  ["invoke", "invoke-ai/InvokeAI"],
  ["comfyui", "Comfy-Org/ComfyUI"],
  ["voicestudio", "debpalash/VoiceStudio"],
  ["vane", "ItzCrazyKns/Vane"],
  ["meetily", "Zackriya-Solutions/meetily"],
  ["handy", "cjpais/Handy"],
];

const headers = { "User-Agent": "prompt-theory-reel", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const out = { fetchedAt: new Date().toISOString(), repos: {} };
for (const [key, full] of REPOS) {
  const res = await fetch(`https://api.github.com/repos/${full}`, { headers });
  if (!res.ok) throw new Error(`${full}: HTTP ${res.status}`);
  const d = await res.json();
  out.repos[key] = {
    fullName: d.full_name,
    htmlUrl: d.html_url,
    stars: d.stargazers_count,
    license: d.license?.spdx_id ?? null,
    pushedAt: d.pushed_at,
    description: d.description,
  };
  console.log(d.full_name.padEnd(32), String(d.stargazers_count).padStart(7), d.license?.spdx_id);
}
const here = path.dirname(fileURLToPath(import.meta.url));
await writeFile(path.join(here, "..", "src", "repos.live.json"), JSON.stringify(out, null, 2) + "\n");
console.log("wrote src/repos.live.json at", out.fetchedAt);
