import live from "./repos.live.json";

export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;

export const TIMING = {
  hook: 96, // 3.2 s
  item: 128, // 4.267 s = 8 beats at ~112.5 BPM
  count: 6,
  end: 120, // 4.0 s
  total: 96 + 6 * 128 + 120, // 984 frames = 32.8 s
  // local frames inside an item scene
  toggleStart: 26,
  toggleEnd: 38,
  flipStart: 38,
  flipMid: 47,
  flipEnd: 57,
  changeAt: 40,
};

export type Word = { t: string; hot?: boolean };

export type Item = {
  key: keyof typeof live.repos;
  tool: string;
  plan: string;
  price: number;
  logo: string;
  logoTileBg: string;
  logoTileBorder?: string;
  repoName: string;
  aka?: string;
  avatar: string;
  avatarBg: string;
  shot: string;
  shotFit: "cover" | "contain";
  shotPos?: string;
  replaces: string; // chip on the repo card, e.g. "Replaces Midjourney Pro"
  replacesShort: string; // end-grid line after "replaces"
  caption: Word[];
};

// Monthly list prices, US dollars, checked on official pricing pages on 30 Dec 2026.
// Midjourney Pro $60, Higgsfield Plus $59, ElevenLabs Creator $22,
// Perplexity Pro $20, Otter.ai Pro $16.99 (yearly billing), Wispr Flow Pro $15 -> $192.99/mo.
export const ITEMS: Item[] = [
  {
    key: "invoke",
    tool: "Midjourney",
    plan: "Midjourney Pro · billed monthly",
    price: 60,
    logo: "assets/logos/paid_midjourney.png",
    logoTileBg: "#FFFFFF",
    repoName: "InvokeAI",
    avatar: "assets/logos/repo_invoke.png",
    avatarBg: "#C8FF3A",
    shot: "assets/ui/invoke.jpg",
    shotFit: "cover",
    shotPos: "50% 42%",
    replaces: "Replaces Midjourney Pro",
    replacesShort: "Midjourney Pro",
    caption: [
      { t: "Generates" },
      { t: "images", hot: true },
      { t: "on" },
      { t: "your" },
      { t: "own" },
      { t: "GPU", hot: true },
    ],
  },
  {
    key: "comfyui",
    tool: "Higgsfield",
    plan: "Higgsfield Plus · billed monthly",
    price: 59,
    logo: "assets/logos/paid_higgsfield.png",
    logoTileBg: "#C8FF3A",
    repoName: "ComfyUI",
    avatar: "assets/logos/repo_comfyui.png",
    avatarBg: "#1B2233",
    shot: "assets/ui/comfyui.jpg",
    shotFit: "cover",
    shotPos: "50% 50%",
    replaces: "Replaces Higgsfield Plus",
    replacesShort: "Higgsfield Plus",
    caption: [
      { t: "Image" },
      { t: "+" },
      { t: "video" },
      { t: "workflows," },
      { t: "node", hot: true },
      { t: "by" },
      { t: "node", hot: true },
    ],
  },
  {
    key: "voicestudio",
    tool: "ElevenLabs",
    plan: "ElevenLabs Creator · billed monthly",
    price: 22,
    logo: "assets/logos/paid_elevenlabs.png",
    logoTileBg: "#FFFFFF",
    repoName: "VoiceStudio",
    avatar: "assets/logos/repo_voicestudio.png",
    avatarBg: "#11141E",
    shot: "assets/ui/voicestudio.jpg",
    shotFit: "cover",
    shotPos: "50% 45%",
    replaces: "Replaces ElevenLabs Creator",
    replacesShort: "ElevenLabs",
    caption: [
      { t: "Clones", hot: true },
      { t: "voices", hot: true },
      { t: "on" },
      { t: "your" },
      { t: "own" },
      { t: "computer" },
    ],
  },
  {
    key: "vane",
    tool: "Perplexity",
    plan: "Perplexity Pro · billed monthly",
    price: 20,
    logo: "assets/logos/paid_perplexity.png",
    logoTileBg: "#0F1420",
    logoTileBorder: "rgba(255,255,255,0.22)",
    repoName: "Vane",
    aka: "formerly Perplexica",
    avatar: "assets/logos/repo_vane.png",
    avatarBg: "#1B2233",
    shot: "assets/ui/vane.jpg",
    shotFit: "cover",
    shotPos: "50% 50%",
    replaces: "Replaces Perplexity Pro",
    replacesShort: "Perplexity Pro",
    caption: [
      { t: "Private" },
      { t: "answers" },
      { t: "with" },
      { t: "cited", hot: true },
      { t: "sources", hot: true },
    ],
  },
  {
    key: "meetily",
    tool: "Otter.ai",
    plan: "Otter.ai Pro · billed yearly",
    price: 16.99,
    logo: "assets/logos/paid_otter.png",
    logoTileBg: "#FFFFFF",
    repoName: "Meetily",
    avatar: "assets/logos/repo_meetily.png",
    avatarBg: "#FFFFFF",
    shot: "assets/ui/meetily.jpg",
    shotFit: "cover",
    shotPos: "50% 50%",
    replaces: "Replaces Otter.ai Pro",
    replacesShort: "Otter.ai Pro",
    caption: [
      { t: "Records" },
      { t: "+" },
      { t: "summarizes" },
      { t: "meetings," },
      { t: "locally", hot: true },
    ],
  },
  {
    key: "handy",
    tool: "Wispr Flow",
    plan: "Wispr Flow Pro · billed monthly",
    price: 15,
    logo: "assets/logos/paid_wisprflow.png",
    logoTileBg: "#FFFFFF",
    repoName: "Handy",
    avatar: "assets/logos/repo_handy.png",
    avatarBg: "#FFC2D6",
    shot: "assets/ui/handy.jpg",
    shotFit: "cover",
    shotPos: "50% 36%",
    replaces: "Replaces Wispr Flow Pro",
    replacesShort: "Wispr Flow Pro",
    caption: [
      { t: "Offline", hot: true },
      { t: "dictation" },
      { t: "that" },
      { t: "types" },
      { t: "while" },
      { t: "you" },
      { t: "talk" },
    ],
  },
];

export const TOTAL_BEFORE = ITEMS.reduce<number[]>((acc, it, i) => {
  acc.push(i === 0 ? ITEMS.reduce((s, x) => s + x.price, 0) : acc[i - 1] - ITEMS[i - 1].price);
  return acc;
}, []);

export const TOTAL_AFTER = ITEMS.map((_, i) => (i === 5 ? 0 : TOTAL_BEFORE[i] - ITEMS[i].price));

export const itemStart = (i: number) => TIMING.hook + i * TIMING.item;
export const endStart = () => TIMING.hook + TIMING.count * TIMING.item;

export const REPOS = live.repos;

export const money = (n: number) => `$${n.toFixed(2)}`;

// Hook captions (word-by-word)
export const HOOK_CAP_A: Word[] = [{ t: "AI" }, { t: "tools" }, { t: "add" }, { t: "up" }, { t: "fast." }];
export const HOOK_CAP_B: Word[] = [
  { t: "Toggle" },
  { t: "them" },
  { t: "OFF.", hot: true },
  { t: "6" },
  { t: "free", hot: true },
  { t: "repos" },
  { t: "do" },
  { t: "the" },
  { t: "same" },
  { t: "job." },
];
export const ALL_CAPTIONS: Word[][] = [HOOK_CAP_A, HOOK_CAP_B, ...ITEMS.map((it) => it.caption)];
