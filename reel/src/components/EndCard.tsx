import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FitText } from "./Qc";
import { COLORS, FONT_BODY, FONT_DISPLAY, clamp } from "../theme";
import { ITEMS } from "../data";

const Tile: React.FC<{ i: number; local: number; fps: number }> = ({ i, local, fps }) => {
  const item = ITEMS[i];
  const f = local - (2 + i * 4);
  const sp = spring({ frame: Math.max(0, f), fps, config: { damping: 14, mass: 0.6 } });
  const col = i % 2;
  const row = Math.floor(i / 2);
  return (
    <div
      style={{
        position: "absolute",
        left: 70 + col * 480,
        top: 660 + row * 186,
        width: 460,
        height: 172,
        borderRadius: 34,
        background: "linear-gradient(180deg, #171C29 0%, #111520 100%)",
        border: "2px solid rgba(255,255,255,0.08)",
        boxShadow: "0 20px 44px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.07)",
        opacity: f < 0 ? 0 : interpolate(f, [0, 4], [0, 1], clamp),
        transform: `translateY(${interpolate(sp, [0, 1], [26, 0])}px) scale(${interpolate(sp, [0, 1], [0.94, 1])})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 18,
          top: 42,
          width: 88,
          height: 88,
          borderRadius: 24,
          background: item.avatarBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          boxShadow: "0 10px 22px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.2)",
        }}
      >
        <Img src={staticFile(item.avatar)} style={{ width: 68, height: 68, objectFit: "contain", borderRadius: 15 }} />
      </div>
      <div style={{ position: "absolute", left: 124, top: 32, width: 322 }}>
        <FitText
          id={`end-name-${i}`}
          text={item.repoName}
          maxWidth={318}
          style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 37, color: COLORS.white, letterSpacing: -0.6, lineHeight: "46px" }}
        />
      </div>
      <div style={{ position: "absolute", left: 124, top: 86, width: 324 }}>
        <FitText
          id={`end-sub-${i}`}
          text={`replaces ${item.replacesShort}`}
          maxWidth={322}
          style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 23, color: COLORS.muted, letterSpacing: 0, lineHeight: "32px" }}
        />
      </div>
    </div>
  );
};

// 28.8 - 32.8 s: $0/mo, all 6 repos on one grid, and the "Comment REPO" call to action.
export const EndCard: React.FC = () => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headSp = spring({ frame: Math.max(0, local - 1), fps, config: { damping: 16, mass: 0.7 } });
  const headO = interpolate(local, [1, 6], [0, 1], clamp);
  const line2Sp = spring({ frame: Math.max(0, local - 6), fps, config: { damping: 15, mass: 0.6 } });

  const btnSp = spring({ frame: Math.max(0, local - 20), fps, config: { damping: 12, stiffness: 170, mass: 0.6 } });
  const btnO = interpolate(local, [20, 25], [0, 1], clamp);
  const pulse = local >= 44 ? 1 + 0.018 * Math.sin((local - 44) * 0.24) : 1;

  const w1 = local - 24; // "Comment"
  const w2 = local - 30; // "REPO"
  const wordStyle = (f: number): React.CSSProperties => {
    const sp = spring({ frame: Math.max(0, f), fps, config: { damping: 12, mass: 0.5, stiffness: 190 } });
    return {
      display: "inline-block",
      opacity: f < 0 ? 0 : interpolate(f, [0, 3], [0, 1], clamp),
      transform: `translateY(${interpolate(sp, [0, 1], [22, 0])}px) scale(${interpolate(sp, [0, 1], [1.3, 1])})`,
    };
  };

  const subO = interpolate(local, [38, 46], [0, 1], clamp);
  const subY = interpolate(subO, [0, 1], [18, 0]);
  const footO = interpolate(local, [48, 56], [0, 1], clamp);

  const gloss = local >= 42 ? ((local - 42) % 44) / 44 : -1;
  const strikeP = interpolate(local, [10, 20], [0, 1], clamp);

  return (
    <>
      {/* headline */}
      <div style={{ position: "absolute", top: 416, left: 0, right: 0, textAlign: "center", opacity: headO, transform: `scale(${interpolate(headSp, [0, 1], [0.92, 1])})` }}>
        <FitText
          id="end-line1"
          text="ALL 6 REPLACED."
          maxWidth={960}
          style={{ fontFamily: FONT_DISPLAY, fontSize: 106, lineHeight: 1, paddingTop: 10, color: COLORS.white, letterSpacing: 1 }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 534,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "baseline",
          opacity: interpolate(local, [6, 11], [0, 1], clamp),
          transform: `translateY(${interpolate(line2Sp, [0, 1], [26, 0])}px)`,
        }}
      >
        <div style={{ position: "relative", display: "inline-block" }}>
          <FitText
            id="end-line2-old"
            text="$193/mo"
            maxWidth={500}
            style={{ fontFamily: FONT_DISPLAY, fontSize: 106, lineHeight: 1, paddingTop: 10, color: "#7C869A", letterSpacing: 1 }}
          />
          <div
            style={{
              position: "absolute",
              left: -10,
              right: -10,
              top: "50%",
              height: 16,
              borderRadius: 10,
              background: "#FF3B4E",
              transformOrigin: "0% 50%",
              transform: `rotate(-3deg) scaleX(${1 - Math.pow(1 - strikeP, 2)})`,
            }}
          />
        </div>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 78, color: COLORS.dim, margin: "0 18px" }}>→</span>
        <FitText
          id="end-line2-new"
          text="$0/mo"
          maxWidth={420}
          style={{ fontFamily: FONT_DISPLAY, fontSize: 106, lineHeight: 1, paddingTop: 10, color: COLORS.lime, letterSpacing: 1, textShadow: "0 0 44px rgba(200,255,58,0.35)" }}
        />
      </div>

      {/* 2 x 3 grid of the 6 repos */}
      {ITEMS.map((it, i) => (
        <Tile key={it.key} i={i} local={local} fps={fps} />
      ))}

      {/* Comment REPO button */}
      <div style={{ position: "absolute", top: 1236, left: 0, right: 0, textAlign: "center", opacity: btnO, transform: `scale(${interpolate(btnSp, [0, 1], [0.7, 1]) * pulse})` }}>
        <div
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 26,
            height: 140,
            padding: "0 56px",
            borderRadius: 38,
            background: `linear-gradient(180deg, ${COLORS.lime} 0%, ${COLORS.limeDeep} 100%)`,
            boxShadow: "0 26px 64px rgba(200,255,58,0.30), inset 0 -8px 0 rgba(0,0,0,0.17), inset 0 3px 0 rgba(255,255,255,0.35)",
            overflow: "hidden",
          }}
        >
          <span style={{ ...wordStyle(w1), fontFamily: FONT_DISPLAY, fontSize: 104, lineHeight: 1, paddingTop: 10, color: COLORS.ink, letterSpacing: 1 }}>
            Comment
          </span>
          <span style={{ ...wordStyle(w2), fontFamily: FONT_DISPLAY, fontSize: 104, lineHeight: 1, paddingTop: 10, color: COLORS.redDeep, letterSpacing: 1 }}>
            REPO
          </span>
          {gloss >= 0 ? (
            <div
              style={{
                position: "absolute",
                top: -80,
                left: -300 + gloss * 1100,
                width: 110,
                height: 320,
                transform: "rotate(22deg)",
                background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))",
                pointerEvents: "none",
              }}
            />
          ) : null}
        </div>
      </div>

      <div style={{ position: "absolute", top: 1398, left: 0, right: 0, textAlign: "center", opacity: subO, transform: `translateY(${subY}px)` }}>
        <FitText
          id="end-sub"
          text="I'll send you all 6 + install steps"
          maxWidth={960}
          style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: COLORS.white, letterSpacing: -0.4 }}
        />
      </div>

      <div style={{ position: "absolute", top: 1462, left: 0, right: 0, textAlign: "center", opacity: footO }}>
        <FitText
          id="end-handle"
          text="@prompt_theory_official"
          maxWidth={960}
          style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: "#8B93A6", letterSpacing: 0.6 }}
        />
      </div>
      <div style={{ position: "absolute", top: 1510, left: 0, right: 0, textAlign: "center", opacity: footO }}>
        <FitText
          id="end-micro"
          text="PRICES + STARS CHECKED DEC 30, 2026"
          maxWidth={960}
          safeBottom={1560}
          style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, letterSpacing: 3.4, color: "#5F6879" }}
        />
      </div>
    </>
  );
};
