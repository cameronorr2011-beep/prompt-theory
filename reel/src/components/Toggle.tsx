import React from "react";
import { COLORS, mixHex } from "../theme";

// iOS-style toggle. p = 0 means ON (green, knob right), p = 1 means OFF (gray, knob left).
export const Toggle: React.FC<{
  p: number;
  width: number;
  height: number;
  pad?: number;
  glow?: string;
}> = ({ p, width, height, pad = 10, glow }) => {
  const knob = height - pad * 2;
  const travel = width - knob - pad * 2;
  const k = Math.max(0, Math.min(1, p));
  const knobX = pad + travel * (1 - k);
  const track = mixHex(COLORS.green, "#3A4253", k);
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 999,
        background: track,
        boxShadow: `inset 0 4px 10px rgba(0,0,0,0.35), inset 0 -3px 6px rgba(255,255,255,0.10), 0 0 0 3px rgba(255,255,255,0.06)${
          glow ? `, 0 16px 50px ${glow}` : ""
        }`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: knobX,
          top: pad,
          width: knob,
          height: knob,
          borderRadius: 999,
          background: "linear-gradient(180deg, #FFFFFF 0%, #E9EDF5 100%)",
          boxShadow: "0 8px 18px rgba(0,0,0,0.45), inset 0 -2px 4px rgba(0,0,0,0.12)",
        }}
      />
    </div>
  );
};
