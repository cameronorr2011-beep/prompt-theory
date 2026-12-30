import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../theme";

// Dark, textured stage: dot grid, hatch bands, accent glows that swap from red (paid) to lime (free),
// animated film grain and a vignette. `phase` 0 = paid, 1 = free.
export const Background: React.FC<{ frame: number; phase: number }> = ({ frame, phase }) => {
  const seed = Math.floor(frame / 2) % 40;
  const drift = Math.sin(frame / 40) * 22;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* base gradient */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(165deg, #0C1019 0%, #090C13 42%, #06080E 100%)",
        }}
      />
      {/* accent glows: red for paid, lime for free */}
      <div
        style={{
          position: "absolute",
          width: 1300,
          height: 1100,
          left: 380 + drift,
          top: -520,
          background: "radial-gradient(closest-side, rgba(255,59,78,0.34), rgba(255,59,78,0.0))",
          opacity: 1 - phase,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1200,
          left: -560 - drift,
          top: -420,
          background: "radial-gradient(closest-side, rgba(200,255,58,0.26), rgba(200,255,58,0.0))",
          opacity: phase,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1300,
          left: 260 - drift,
          top: 1050,
          background: "radial-gradient(closest-side, rgba(86,104,255,0.22), rgba(86,104,255,0.0))",
          opacity: 0.75,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          left: -520 + drift,
          top: 980,
          background: "radial-gradient(closest-side, rgba(200,255,58,0.16), rgba(200,255,58,0.0))",
          opacity: phase,
        }}
      />

      {/* dot grid, faded at the edges */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.13) 1.6px, transparent 1.9px)",
          backgroundSize: "56px 56px",
          backgroundPosition: `${(frame * 0.05) % 56}px 0px`,
          WebkitMaskImage: "radial-gradient(ellipse 78% 72% at 50% 46%, rgba(0,0,0,1) 28%, rgba(0,0,0,0) 100%)",
          maskImage: "radial-gradient(ellipse 78% 72% at 50% 46%, rgba(0,0,0,1) 28%, rgba(0,0,0,0) 100%)",
          opacity: 0.9,
        }}
      />

      {/* diagonal hatch bands top-right and bottom-left */}
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 260,
          right: -480,
          top: 60,
          transform: "rotate(-24deg)",
          backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.075) 0px, rgba(255,255,255,0.075) 12px, rgba(255,255,255,0) 12px, rgba(255,255,255,0) 34px)",
          WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,0), rgba(0,0,0,1) 45%, rgba(0,0,0,1) 100%)",
          maskImage: "linear-gradient(90deg, rgba(0,0,0,0), rgba(0,0,0,1) 45%, rgba(0,0,0,1) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 240,
          left: -520,
          top: 1620,
          transform: "rotate(-24deg)",
          backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 12px, rgba(255,255,255,0) 12px, rgba(255,255,255,0) 34px)",
          WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
          maskImage: "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* thin side rails */}
      <div style={{ position: "absolute", left: 26, top: 170, bottom: 170, width: 2, background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.14), rgba(255,255,255,0))" }} />
      <div style={{ position: "absolute", right: 26, top: 170, bottom: 170, width: 2, background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.14), rgba(255,255,255,0))" }} />

      {/* film grain */}
      <AbsoluteFill style={{ opacity: 0.16, mixBlendMode: "overlay" }}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves={2} seed={seed} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="1080" height="1920" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>

      {/* vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 78% 70% at 50% 46%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
