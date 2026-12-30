import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PaidFace } from "./PaidFace";
import { RepoFace } from "./RepoFace";
import { WordCaption, fitCaptionSize } from "./WordCaption";
import { FitText } from "./Qc";
import { COLORS, FONT_BODY, clamp } from "../theme";
import { ITEMS, TIMING, TOTAL_AFTER, TOTAL_BEFORE, money } from "../data";

const shell: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  borderRadius: 64,
  background: "linear-gradient(180deg, #191E2B 0%, #10131C 100%)",
  border: "2px solid rgba(255,255,255,0.09)",
  boxShadow: "0 46px 100px rgba(0,0,0,0.62), inset 0 2px 0 rgba(255,255,255,0.10)",
  overflow: "hidden",
};

const glow: React.CSSProperties = {
  position: "absolute",
  width: 760,
  height: 520,
  borderRadius: 999,
  filter: "blur(0px)",
};

// One paid tool -> toggle off -> free repo, with the word-by-word caption under the card.
export const ItemScene: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const capSize = fitCaptionSize();
  const { fps } = useVideoConfig();
  const item = ITEMS[index];

  const enter = spring({ frame, fps, config: { damping: 18, mass: 0.7 } });
  const exit = interpolate(frame, [TIMING.item - 6, TIMING.item], [0, 1], clamp);
  const enterO = interpolate(frame, [0, 5], [0, 1], clamp);
  const scale = interpolate(enter, [0, 1], [0.955, 1]) * (1 + 0.035 * exit);
  const ty = interpolate(enter, [0, 1], [34, 0]) - 26 * exit;

  const frontRot = frame <= TIMING.flipMid ? interpolate(frame, [TIMING.flipStart, TIMING.flipMid], [0, -96], clamp) : -96;
  const backRot = frame >= TIMING.flipMid ? interpolate(frame, [TIMING.flipMid, TIMING.flipEnd], [96, 0], clamp) : 96;
  const faceStyle = (rot: number, visible: boolean): React.CSSProperties => ({
    position: "absolute",
    inset: 0,
    transformStyle: "preserve-3d",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    transform: `rotateY(${rot}deg)`,
    opacity: visible ? 1 : 0,
  });

  const flash = interpolate(frame, [TIMING.flipMid - 5, TIMING.flipMid, TIMING.flipMid + 8], [0, 0.62, 0], clamp);
  const capStart = TIMING.flipEnd + 1;
  const step = Math.max(5, Math.min(9, Math.floor(42 / Math.max(1, item.caption.length - 1))));
  const saved = TOTAL_BEFORE[0] - TOTAL_AFTER[index];
  const savedO = interpolate(frame, [TIMING.changeAt + 2, TIMING.changeAt + 10], [0, 1], clamp);
  const free = frame >= TIMING.flipMid;
  const accent = free ? "rgba(200,255,58,0.13)" : "rgba(255,59,78,0.14)";

  return (
    <>
      {/* card */}
      <div style={{ position: "absolute", left: 90, top: 408, width: 900, height: 800, perspective: 2400, opacity: enterO }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${ty}px) scale(${scale})`, transformStyle: "preserve-3d" }}>
          {/* front */}
          <div style={faceStyle(frontRot, frame < TIMING.flipMid)}>
            <div style={shell}>
              <div style={{ ...glow, right: -260, top: -260, background: "radial-gradient(closest-side, rgba(255,59,78,0.22), rgba(255,59,78,0))" }} />
              <PaidFace item={item} index={index} />
            </div>
          </div>
          {/* back */}
          <div style={faceStyle(backRot, frame >= TIMING.flipMid)}>
            <div style={shell}>
              <div style={{ ...glow, left: -260, top: -260, background: "radial-gradient(closest-side, rgba(200,255,58,0.20), rgba(200,255,58,0))" }} />
              <div style={{ ...glow, right: -300, bottom: -320, background: "radial-gradient(closest-side, rgba(86,104,255,0.20), rgba(86,104,255,0))" }} />
              <RepoFace item={item} index={index} />
            </div>
          </div>
        </div>
        {/* flip flash */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 64,
            pointerEvents: "none",
            background: `linear-gradient(180deg, rgba(200,255,58,0) 43%, rgba(230,255,160,${flash}) 50%, rgba(200,255,58,0) 57%)`,
            opacity: flash > 0.02 ? 1 : 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: 70,
            pointerEvents: "none",
            boxShadow: `0 0 ${90 * flash}px ${accent}`,
            opacity: flash > 0.02 ? 1 : 0,
          }}
        />
      </div>

      {/* word-by-word caption */}
      <WordCaption id={`cap-${index}`} words={item.caption} start={capStart} step={step} top={1240} size={capSize} />

      {/* live savings ticker */}
      <div style={{ position: "absolute", top: 1486, left: 0, right: 0, textAlign: "center", opacity: savedO }}>
        <FitText
          id={`saved-${index}`}
          text={`TOGGLED OFF SO FAR · ${money(saved)}/mo SAVED`}
          maxWidth={940}
          safeBottom={1560}
          style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 23, letterSpacing: 3.2, color: COLORS.dim }}
        />
      </div>
    </>
  );
};
