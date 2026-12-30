export const FONT_DISPLAY = "'Anton', 'Arial Black', Impact, sans-serif";
export const FONT_BODY = "'Inter', system-ui, -apple-system, sans-serif";
export const FONT_MONO = "'JetBrains Mono', ui-monospace, 'Courier New', monospace";

export const COLORS = {
  bg: "#07090F",
  cardTop: "#191E2B",
  cardBottom: "#10131C",
  panel: "#0B0E16",
  tile: "#131824",
  white: "#F7F9FC",
  muted: "#98A2B3",
  dim: "#6E788C",
  red: "#FF3B4E",
  redDeep: "#D81E3F",
  redSoft: "#FF7A88",
  lime: "#C8FF3A",
  limeDeep: "#9EE600",
  green: "#2ED573",
  ink: "#090B10",
};

export const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
};

export const mixHex = (a: string, b: string, t: number): string => {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(r1 + (r2 - r1) * k);
  const g = Math.round(g1 + (g2 - g1) * k);
  const bl = Math.round(b1 + (b2 - b1) * k);
  return `rgb(${r}, ${g}, ${bl})`;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
