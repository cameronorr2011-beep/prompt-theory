import React from "react";
import { FitText } from "./Qc";
import { COLORS, FONT_BODY, FONT_DISPLAY } from "../theme";

// Prompt Theory brand row shown at the top of every scene.
export const BrandRow: React.FC<{ top?: number; opacity?: number }> = ({ top = 108, opacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        top,
        height: 42,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: `linear-gradient(160deg, ${COLORS.lime} 0%, ${COLORS.limeDeep} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 18px rgba(200,255,58,0.35)",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 28, color: COLORS.ink, lineHeight: 1, paddingTop: 3 }}>P</span>
        </div>
        <FitText
          id="brand-name"
          text="PROMPT THEORY"
          maxWidth={360}
          safeTop={96}
          style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 29, letterSpacing: 3.2, color: COLORS.white }}
        />
      </div>
      <FitText
        id="brand-handle"
        text="@prompt_theory_official"
        maxWidth={340}
        safeTop={96}
        style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 24, letterSpacing: 0.2, color: "#7F889B" }}
      />
    </div>
  );
};
