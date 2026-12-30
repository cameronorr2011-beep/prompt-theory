import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FitText } from "./Qc";
import { COLORS, FONT_BODY, FONT_DISPLAY, FONT_MONO, clamp } from "../theme";
import { REPOS, TIMING, type Item } from "../data";

export const GithubMark: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export const StarIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <path d="M12 1.6l3.08 6.62 7.02.76-5.23 4.74 1.45 6.94L12 17.13l-6.32 3.53 1.45-6.94L1.9 8.98l7.02-.76L12 1.6z" />
  </svg>
);

const strikePrice = (p: number) => `$${Number.isInteger(p) ? p.toFixed(0) : p.toFixed(2)}/mo`;

// Back face of the card: the free open-source repo that replaces the paid tool.
export const RepoFace: React.FC<{ item: Item; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const repo = REPOS[item.key];

  const t = frame - TIMING.flipMid;
  const countP = interpolate(frame, [TIMING.flipMid + 4, TIMING.flipMid + 30], [0, 1], clamp);
  const countE = 1 - Math.pow(1 - countP, 3);
  const starsShown = Math.round(repo.stars * countE);
  const shotSp = spring({ frame: Math.max(0, t), fps, config: { damping: 18, mass: 0.8 } });
  // spring settle, then a slow push-in for the rest of the item so the card never sits fully still
  const driftP = interpolate(frame, [TIMING.flipMid + 6, TIMING.item + 4], [0, 1], clamp);
  const shotScale = interpolate(shotSp, [0, 1], [1.1, 1]) + 0.055 * driftP;
  const topO = interpolate(frame, [TIMING.flipMid + 1, TIMING.flipMid + 8], [0, 1], clamp);
  const lowO = interpolate(frame, [TIMING.flipMid + 6, TIMING.flipMid + 14], [0, 1], clamp);
  const starPop = spring({ frame: Math.max(0, frame - (TIMING.flipMid + 28)), fps, config: { damping: 9, stiffness: 220, mass: 0.5 } });
  const starScale = frame >= TIMING.flipMid + 28 ? interpolate(starPop, [0, 1], [1.14, 1]) : 1;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* FREE REPO chip */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 34,
          height: 50,
          padding: "0 22px 0 18px",
          borderRadius: 999,
          background: `linear-gradient(180deg, ${COLORS.lime} 0%, ${COLORS.limeDeep} 100%)`,
          display: "flex",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 12px 28px rgba(200,255,58,0.25), inset 0 -4px 0 rgba(0,0,0,0.14)",
        }}
      >
        <GithubMark size={24} color={COLORS.ink} />
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 30, color: COLORS.ink, lineHeight: 1, paddingTop: 4, letterSpacing: 1 }}>FREE REPO</span>
      </div>
      <div style={{ position: "absolute", right: 44, top: 44 }}>
        <FitText
          id={`repo-step-${index}`}
          text={`${index + 1}/6`}
          maxWidth={120}
          style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: COLORS.muted }}
        />
      </div>

      {/* GitHub path + live stars */}
      <div style={{ position: "absolute", left: 44, right: 44, top: 98, height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: topO }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <GithubMark size={32} color="#E6EAF2" />
          <FitText
            id={`repo-path-${index}`}
            text={repo.fullName}
            maxWidth={500}
            style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 29, color: "#C9D1E0" }}
          />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            height: 52,
            padding: "0 20px",
            borderRadius: 999,
            background: COLORS.panel,
            border: "2px solid rgba(255,255,255,0.10)",
            transform: `scale(${starScale})`,
            transformOrigin: "100% 50%",
          }}
        >
          <StarIcon size={27} color={COLORS.lime} />
          <FitText
            id={`repo-stars-${index}`}
            text={starsShown.toLocaleString("en-US")}
            maxWidth={220}
            style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 31, color: COLORS.white, letterSpacing: 0.3 }}
          />
        </div>
      </div>

      {/* repo name */}
      <div style={{ position: "absolute", left: 44, right: 44, top: 150, height: 124, display: "flex", alignItems: "baseline", gap: 16, opacity: topO }}>
        <FitText
          id={`repo-name-${index}`}
          text={item.repoName}
          maxWidth={item.aka ? 530 : 812}
          safeBottom={1560}
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 104,
            lineHeight: 1,
            paddingTop: 10,
            color: COLORS.white,
            letterSpacing: 0.5,
            textShadow: "0 10px 34px rgba(0,0,0,0.5)",
          }}
        />
        {item.aka ? (
          <FitText
            id={`repo-aka-${index}`}
            text={item.aka}
            maxWidth={300}
            style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 26, color: COLORS.muted }}
          />
        ) : null}
      </div>

      {/* real UI screenshot */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 292,
          width: 812,
          height: 416,
          borderRadius: 32,
          overflow: "hidden",
          background: "#0A0D15",
          border: "2px solid rgba(255,255,255,0.11)",
          boxShadow: "0 24px 50px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,255,255,0.08)",
        }}
      >
        <Img
          src={staticFile(item.shot)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: item.shotFit,
            objectPosition: item.shotPos ?? "50% 50%",
            transform: `scale(${shotScale})`,
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(7,9,15,0) 62%, rgba(7,9,15,0.55) 100%)" }} />
        <div
          style={{
            position: "absolute",
            left: 16,
            bottom: 16,
            height: 42,
            padding: "0 18px",
            borderRadius: 999,
            background: "rgba(7,9,15,0.84)",
            border: "1.5px solid rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            opacity: lowO,
          }}
        >
          <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, color: "#E6EAF2", letterSpacing: 0.4 }}>
            {repo.license} · runs on your own machine
          </span>
        </div>
      </div>

      {/* replaces + price drop */}
      <div style={{ position: "absolute", left: 44, right: 44, top: 730, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: lowO }}>
        <div
          style={{
            height: 52,
            padding: "0 20px",
            borderRadius: 999,
            background: "rgba(255,59,78,0.13)",
            border: "2px solid rgba(255,59,78,0.32)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <FitText
            id={`repo-replaces-${index}`}
            text={item.replaces}
            maxWidth={470}
            style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: "#FF8A96" }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <span style={{ fontFamily: FONT_MONO, fontWeight: 600, fontSize: 29, color: "#8B93A6" }}>{strikePrice(item.price)}</span>
            <div style={{ position: "absolute", left: -4, right: -4, top: "52%", height: 4, borderRadius: 3, background: "#FF5D6C", transform: "rotate(-5deg)" }} />
          </div>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: COLORS.dim }}>→</span>
          <FitText
            id={`repo-zero-${index}`}
            text="$0"
            maxWidth={90}
            style={{ fontFamily: FONT_DISPLAY, fontSize: 48, lineHeight: 1, paddingTop: 8, color: COLORS.lime, letterSpacing: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
};
