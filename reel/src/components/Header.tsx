import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandRow } from "./BrandRow";
import { FitText, QcBox } from "./Qc";
import { COLORS, FONT_BODY, FONT_DISPLAY, clamp, hexToRgb, mixHex } from "../theme";
import { ITEMS, TIMING, TOTAL_AFTER, TOTAL_BEFORE, endStart, itemStart, money } from "../data";

const rgba = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

// Persistent top bar for the 6 item scenes and the end card:
// brand, 6-step progress, and the running "PAID TOOLS ~$X/mo" pill that rolls down after each toggle.
export const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < TIMING.hook) return null;

  const end = endStart();
  const seg = frame < end ? Math.min(5, Math.floor((frame - TIMING.hook) / TIMING.item)) : 6;
  const local = frame < end ? frame - itemStart(seg) : frame - end;

  let val = 0;
  let zeroMix = 0;
  let zero = false;
  let delta = 0;
  let saving = false;
  let bump = 1;

  if (seg < 6) {
    const from = TOTAL_BEFORE[seg];
    const to = TOTAL_AFTER[seg];
    const p = interpolate(local, [TIMING.changeAt, TIMING.changeAt + 12], [0, 1], clamp);
    const eased = 1 - Math.pow(1 - p, 3);
    val = from + (to - from) * eased;
    delta = from - to;
    saving = local >= TIMING.changeAt && local < 86;
    const sp = spring({ frame: Math.max(0, local - TIMING.changeAt), fps, config: { damping: 10, stiffness: 210, mass: 0.6 } });
    bump = local >= TIMING.changeAt ? interpolate(sp, [0, 1], [1.085, 1]) : 1;
    zero = to <= 0 && p >= 1;
    zeroMix = to <= 0 ? (p >= 1 ? 1 : Math.pow(eased, 2.4)) : 0;
  } else {
    val = 0;
    zeroMix = 1;
    zero = true;
  }

  const bgTop = mixHex("#FF4D5E", COLORS.lime, zeroMix);
  const bgBottom = mixHex("#D81E3F", COLORS.limeDeep, zeroMix);
  const textColor = mixHex("#FFFFFF", COLORS.ink, zeroMix);
  const shadow = mixHex("#FF3B4E", "#C8FF3A", zeroMix);
  const label = saving ? `−${money(delta)} SAVED THIS MONTH` : zero ? "ALL 6 TOGGLED OFF" : "PAID TOOLS";
  const labelColor = saving || zero ? COLORS.lime : COLORS.muted;

  const enterO = interpolate(frame, [TIMING.hook, TIMING.hook + 5], [0, 1], clamp);
  const pillText = `~${money(val)}/mo`;

  return (
    <>
      <div style={{ opacity: enterO }}>
        <BrandRow top={108} />
      </div>

      {/* 6-step progress */}
      <QcBox id="progress" label="progress segments" style={{ left: 56, top: 170, width: 968, height: 8 }} safeTop={150} opacity={enterO}>
        <div style={{ display: "flex", gap: 10, width: "100%", height: 8 }}>
          {ITEMS.map((_, i) => {
            const s = itemStart(i);
            const fill = frame >= end ? 1 : frame >= s + TIMING.item ? 1 : frame <= s ? 0 : (frame - s) / TIMING.item;
            const active = frame >= s && frame < s + TIMING.item;
            return (
              <div key={i} style={{ flex: 1, height: 8, borderRadius: 999, background: "rgba(255,255,255,0.13)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${fill * 100}%`,
                    height: 8,
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${COLORS.limeDeep}, ${COLORS.lime})`,
                    boxShadow: active ? "0 0 18px rgba(200,255,58,0.65)" : undefined,
                  }}
                />
              </div>
            );
          })}
        </div>
      </QcBox>

      {/* running total */}
      <div style={{ position: "absolute", top: 214, left: 0, right: 0, height: 166, opacity: enterO }}>
        <div style={{ textAlign: "center" }}>
          <FitText
            id="pill-label"
            text={label}
            maxWidth={900}
            safeTop={180}
            style={{
              fontFamily: FONT_BODY,
              fontWeight: 800,
              fontSize: 28,
              letterSpacing: 5,
              lineHeight: "36px",
              height: 36,
              color: labelColor,
            }}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <div
            style={{
              height: 120,
              padding: "0 54px",
              borderRadius: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `linear-gradient(180deg, ${bgTop} 0%, ${bgBottom} 100%)`,
              boxShadow: `0 18px 46px ${rgba(shadow, 0.42)}, inset 0 -7px 0 rgba(0,0,0,0.20), inset 0 3px 0 rgba(255,255,255,0.24)`,
              transform: `scale(${bump})`,
            }}
          >
            <FitText
              id="pill-total"
              text={pillText}
              maxWidth={860}
              safeTop={180}
              safeBottom={1570}
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 96,
                lineHeight: 1,
                paddingTop: 11,
                letterSpacing: 1,
                color: textColor,
                textShadow: "0 4px 0 rgba(0,0,0,0.16)",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
