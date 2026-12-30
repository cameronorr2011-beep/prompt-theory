import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FitText } from "./Qc";
import { Toggle } from "./Toggle";
import { COLORS, FONT_BODY, FONT_DISPLAY, FONT_MONO, clamp } from "../theme";
import { TIMING, type Item } from "../data";

const priceLabel = (p: number) => `$${Number.isInteger(p) ? p.toFixed(0) : p.toFixed(2)}`;

// Front face of the card: the paid tool, its monthly price and the ON toggle that will be switched off.
export const PaidFace: React.FC<{ item: Item; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const off = interpolate(frame, [TIMING.toggleStart, TIMING.toggleEnd], [0, 1], clamp);
  const offE = 1 - Math.pow(1 - off, 3);
  const dim = interpolate(off, [0.55, 1], [1, 0.8], clamp);
  // small "press" squash around the flip; starts at 1 so the switch is on screen from frame 0
  const press = interpolate(frame, [TIMING.toggleStart - 2, TIMING.toggleStart, TIMING.toggleStart + 3], [1, 0.94, 1], clamp);
  const ripple = off > 0 ? (1 - offE) * 0.85 : 0;
  const rw = 190 + 200 * offE;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: dim }}>
      {/* PAID chip */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 38,
          height: 50,
          padding: "0 24px",
          borderRadius: 999,
          background: "rgba(255,59,78,0.14)",
          border: "2px solid rgba(255,59,78,0.34)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <FitText
          id={`paid-chip-${index}`}
          text="PAID"
          maxWidth={200}
          style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: COLORS.redSoft }}
        />
      </div>
      <div style={{ position: "absolute", right: 44, top: 44 }}>
        <FitText
          id={`paid-step-${index}`}
          text={`${index + 1}/6`}
          maxWidth={120}
          style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: COLORS.muted }}
        />
      </div>

      {/* logo tile */}
      <div
        style={{
          position: "absolute",
          left: 365,
          top: 86,
          width: 170,
          height: 170,
          borderRadius: 42,
          background: item.logoTileBg,
          border: item.logoTileBorder ?? "2px solid rgba(255,255,255,0.12)",
          boxShadow: "0 22px 46px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Img src={staticFile(item.logo)} style={{ width: 124, height: 124, objectFit: "contain", borderRadius: 26 }} />
      </div>

      {/* tool name + plan */}
      <div style={{ position: "absolute", top: 292, left: 44, right: 44, textAlign: "center" }}>
        <FitText
          id={`paid-name-${index}`}
          text={item.tool}
          maxWidth={800}
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 100,
            lineHeight: 1,
            paddingTop: 12,
            color: COLORS.white,
            letterSpacing: 0.5,
          }}
        />
      </div>
      <div style={{ position: "absolute", top: 420, left: 44, right: 44, textAlign: "center" }}>
        <FitText
          id={`paid-plan-${index}`}
          text={item.plan}
          maxWidth={800}
          style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, color: COLORS.muted, letterSpacing: 0.2 }}
        />
      </div>

      {/* price + toggle panel */}
      <div
        style={{
          position: "absolute",
          left: 44,
          right: 44,
          top: 514,
          height: 208,
          borderRadius: 44,
          background: COLORS.panel,
          border: "2px solid rgba(255,255,255,0.07)",
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.05), 0 16px 34px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ position: "absolute", left: 40, top: 28 }}>
          <FitText
            id={`paid-paylabel-${index}`}
            text="YOU PAY EVERY MONTH"
            maxWidth={460}
            style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "#7C869A" }}
          />
        </div>
        <div style={{ position: "absolute", left: 36, top: 64, display: "flex", alignItems: "flex-end" }}>
          <FitText
            id={`paid-price-${index}`}
            text={priceLabel(item.price)}
            maxWidth={450}
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: Number.isInteger(item.price) ? 132 : 116,
              lineHeight: 1,
              paddingTop: Number.isInteger(item.price) ? 14 : 16,
              color: COLORS.white,
              letterSpacing: 0.5,
              textShadow: "0 6px 0 rgba(0,0,0,0.25)",
            }}
          />
          <FitText
            id={`paid-per-${index}`}
            text="/mo"
            maxWidth={130}
            style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 38, color: COLORS.muted, marginLeft: 8, marginBottom: 18 }}
          />
        </div>

        {/* toggle with ripple */}
        <div style={{ position: "absolute", right: 40, top: 52, width: 190, height: 104 }}>
          <div
            style={{
              position: "absolute",
              left: 95 - rw / 2,
              top: 52 - rw / 2,
              width: rw,
              height: rw,
              borderRadius: 999,
              border: "4px solid rgba(255,90,105,0.6)",
              opacity: ripple,
            }}
          />
          <div style={{ transform: `scale(${press})` }}>
            <Toggle p={offE} width={190} height={104} pad={9} glow={off < 0.5 ? "rgba(46,213,115,0.32)" : "rgba(0,0,0,0)"} />
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 744, left: 44, right: 44, textAlign: "center" }}>
        <FitText
          id={`paid-hint-${index}`}
          text="TOGGLE OFF → SEE THE FREE REPLACEMENT"
          maxWidth={810}
          style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 23, letterSpacing: 3, color: "#6E788C" }}
        />
      </div>
    </div>
  );
};
