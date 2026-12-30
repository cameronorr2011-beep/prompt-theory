import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_BODY, clamp } from "../theme";
import { QcBox } from "./Qc";
import { ALL_CAPTIONS, type Word } from "../data";

// Shared caption size: the largest size (<= maxSize) where every caption fits its box in at most 2 lines.
// Measured in the browser with canvas text metrics so the layout is deterministic and never overflows.
const CAP_W = 1080 - 48 * 2;
const WORD_MARGIN = 11;
const TRACK = -1.6;
let mctx: CanvasRenderingContext2D | null = null;

const wordW = (t: string, size: number) => {
  if (!mctx) {
    const c = document.createElement("canvas");
    mctx = c.getContext("2d");
  }
  let w = 0;
  if (mctx) {
    mctx.font = `900 ${size}px Inter, Arial, sans-serif`;
    w = mctx.measureText(t).width;
  } else {
    w = t.length * size * 0.62;
  }
  return Math.max(0, w + TRACK * t.length);
};

const linesAt = (words: Word[], size: number) => {
  let lines = 1;
  let x = 0;
  for (const w of words) {
    const ww = wordW(w.t, size) + WORD_MARGIN * 2;
    if (x > 0 && x + ww > CAP_W - 36) {
      lines += 1;
      x = ww;
    } else {
      x += ww;
    }
    if (x > CAP_W - 24) return 99;
  }
  return lines;
};

let cachedSize: number | null = null;
export const fitCaptionSize = (maxSize = 78): number => {
  const captions = ALL_CAPTIONS;
  if (typeof document === "undefined") return maxSize;
  if (cachedSize !== null) return cachedSize;
  for (let size = maxSize; size >= 56; size -= 1) {
    if (captions.every((c) => linesAt(c, size) <= 2)) {
      cachedSize = size;
      return size;
    }
  }
  cachedSize = 56;
  return 56;
};

// Word-by-word caption: each word pops in on its own beat; hot words are lime with a marker bar.
export const WordCaption: React.FC<{
  id: string;
  words: Word[];
  start: number;
  step: number;
  top: number;
  size?: number;
  opacity?: number;
  safeBottom?: number;
}> = ({ id, words, start, step, top, size = 76, opacity = 1, safeBottom = 1570 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <QcBox
      id={id}
      label={words.map((w) => w.t).join(" ")}
      style={{
        left: 48,
        right: 48,
        top,
        textAlign: "center",
        fontFamily: FONT_BODY,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.1,
        letterSpacing: -1.6,
        opacity,
      }}
      safeTop={top - 2}
      safeBottom={safeBottom}
    >
      {words.map((w, i) => {
        const f = frame - (start + i * step);
        const sp = spring({ frame: Math.max(0, f), fps, config: { damping: 13, mass: 0.5, stiffness: 180 } });
        const vis = f < 0 ? 0 : interpolate(f, [0, 3], [0, 1], clamp);
        const scale = interpolate(sp, [0, 1], [1.28, 1]);
        const ty = interpolate(sp, [0, 1], [16, 0]);
        const color = w.hot ? COLORS.lime : COLORS.white;
        return (
          <span
            key={`${w.t}-${i}`}
            style={{
              display: "inline-block",
              position: "relative",
              margin: "0 11px",
              opacity: vis,
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${ty}px) scale(${scale})`,
                transformOrigin: "50% 70%",
                color,
                textShadow: w.hot ? "0 0 34px rgba(200,255,58,0.35)" : "0 6px 24px rgba(0,0,0,0.55)",
              }}
            >
              {w.t}
            </span>
            {w.hot ? (
              <span
                style={{
                  position: "absolute",
                  left: 4,
                  right: 4,
                  bottom: 2,
                  height: 8,
                  borderRadius: 6,
                  background: COLORS.lime,
                  opacity: 0.9,
                  transformOrigin: "0% 50%",
                  transform: `scaleX(${interpolate(sp, [0, 1], [0, 1])})`,
                }}
              />
            ) : null}
          </span>
        );
      })}
    </QcBox>
  );
};
