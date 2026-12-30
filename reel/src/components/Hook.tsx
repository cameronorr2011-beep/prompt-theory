import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrandRow } from "./BrandRow";
import { FitText } from "./Qc";
import { Toggle } from "./Toggle";
import { WordCaption, fitCaptionSize } from "./WordCaption";
import { COLORS, FONT_BODY, FONT_DISPLAY, clamp, mixHex } from "../theme";
import { HOOK_CAP_A, HOOK_CAP_B, ITEMS } from "../data";

// 0.0 - 3.2 s: the $193/mo bill is toggled OFF on screen and 6 free repos slam in.
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, mass: 0.7, stiffness: 160 } });
  const priceScale = interpolate(enter, [0, 1], [1.2, 1]);
  const priceOpacity = interpolate(frame, [0, 3], [0.55, 1], clamp);

  const offP = interpolate(frame, [20, 32], [0, 1], clamp);
  const offE = 1 - Math.pow(1 - offP, 3);
  const strikeP = interpolate(frame, [22, 34], [0, 1], clamp);
  const strikeE = 1 - Math.pow(1 - strikeP, 2);

  const stampF = frame - 30;
  const stampSp = spring({ frame: Math.max(0, stampF), fps, config: { damping: 11, stiffness: 190, mass: 0.6 } });
  const stampO = stampF < 0 ? 0 : interpolate(stampF, [0, 3], [0, 1], clamp);
  const stampScale = interpolate(stampSp, [0, 1], [1.8, 1]);

  const subFade = interpolate(frame, [44, 52], [0, 1], clamp);
  const hookTotal = Math.round(ITEMS.reduce((s, x) => s + x.price, 0));

  const exitP = interpolate(frame, [90, 96], [0, 1], clamp);
  const hintSwap = interpolate(frame, [32, 38], [0, 1], clamp);

  const priceColor = mixHex(COLORS.white, "#9AA3B6", strikeP);
  const capSize = fitCaptionSize();

  return (
    <AbsoluteFill style={{ opacity: 1 - exitP, transform: `translateY(${-34 * exitP}px)` }}>
      <BrandRow top={108} />

      <div style={{ position: "absolute", top: 226, left: 0, right: 0, textAlign: "center" }}>
        <FitText
          id="hook-label"
          text="YOUR AI SUBSCRIPTIONS · EVERY MONTH"
          maxWidth={940}
          safeTop={180}
          style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: COLORS.muted }}
        />
      </div>

      {/* giant monthly total */}
      <div
        style={{
          position: "absolute",
          top: 268,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          transform: `scale(${priceScale})`,
          opacity: priceOpacity,
        }}
      >
        <div style={{ position: "relative", display: "inline-block" }}>
          <FitText
            id="hook-price"
            text={`~$${hookTotal}`}
            maxWidth={850}
            safeTop={200}
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 246,
              lineHeight: 0.92,
              paddingTop: 20,
              letterSpacing: -2,
              color: priceColor,
              textShadow: "0 22px 60px rgba(0,0,0,0.6)",
            }}
          />
          {/* strike-through drawing left to right */}
          <div
            style={{
              position: "absolute",
              left: -18,
              right: -18,
              top: "50%",
              height: 30,
              borderRadius: 18,
              background: "linear-gradient(90deg, #FF3B4E, #FF7A5C)",
              boxShadow: "0 10px 30px rgba(255,59,78,0.55)",
              transformOrigin: "0% 50%",
              transform: `rotate(-4deg) scaleX(${strikeE})`,
              opacity: strikeP > 0 ? 1 : 0,
            }}
          />
        </div>
        <FitText
          id="hook-per"
          text="/mo"
          maxWidth={220}
          safeTop={200}
          style={{
            fontFamily: FONT_BODY,
            fontWeight: 800,
            fontSize: 72,
            color: strikeP > 0 ? "#8A93A6" : COLORS.muted,
            marginLeft: 12,
            marginBottom: 42,
          }}
        />
      </div>

      {/* sub line crossfade */}
      <div style={{ position: "absolute", top: 664, left: 0, right: 0, height: 50, textAlign: "center" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: 1 - subFade, transform: `translateY(${-16 * subFade}px)` }}>
          <FitText
            id="hook-sub-a"
            text="6 paid AI tools · one monthly bill"
            maxWidth={920}
            style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: COLORS.muted }}
          />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: subFade, transform: `translateY(${16 * (1 - subFade)}px)` }}>
          <FitText
            id="hook-sub-b"
            text="6 free repos do the same jobs"
            maxWidth={920}
            style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, color: COLORS.white }}
          />
        </div>
      </div>

      {/* the bill toggle */}
      <div style={{ position: "absolute", top: 748, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Toggle p={offE} width={280} height={140} pad={14} glow={offP < 0.5 ? "rgba(46,213,115,0.35)" : "rgba(0,0,0,0)"} />
          <div
            style={{
              position: "absolute",
              left: 140 - (150 + 190 * offE),
              top: 70 - (150 + 190 * offE),
              width: 2 * (150 + 190 * offE),
              height: 2 * (150 + 190 * offE),
              borderRadius: 999,
              border: "5px solid rgba(200,255,58,0.7)",
              opacity: offP > 0 && offP < 1 ? (1 - offE) * 0.85 : 0,
            }}
          />
        </div>
        <div style={{ position: "relative", marginTop: 14, height: 30 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: 1 - hintSwap }}>
            <FitText
              id="hook-toggle-hint-a"
              text="TOGGLE THE BILL OFF"
              maxWidth={700}
              style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: COLORS.dim }}
            />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: hintSwap }}>
            <FitText
              id="hook-toggle-hint-b"
              text="BILL TOGGLED OFF"
              maxWidth={700}
              style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 5, color: COLORS.lime }}
            />
          </div>
        </div>
      </div>

      {/* lime stamp */}
      <div style={{ position: "absolute", top: 986, left: 0, right: 0, textAlign: "center" }}>
        <div
          style={{
            display: "inline-block",
            opacity: stampO,
            transform: `rotate(-2.5deg) scale(${stampScale})`,
            background: `linear-gradient(180deg, ${COLORS.lime} 0%, ${COLORS.limeDeep} 100%)`,
            borderRadius: 34,
            padding: "14px 44px 4px",
            boxShadow: `0 26px 60px rgba(200,255,58,0.28), inset 0 -8px 0 rgba(0,0,0,0.16), 0 0 0 4px rgba(200,255,58,0.16)`,
          }}
        >
          <FitText
            id="hook-stamp"
            text="6 FREE REPOS"
            maxWidth={820}
            style={{ fontFamily: FONT_DISPLAY, fontSize: 104, lineHeight: 1, color: COLORS.ink, letterSpacing: 1 }}
          />
        </div>
      </div>

      {/* repo logo row */}
      <div style={{ position: "absolute", top: 1172, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {ITEMS.map((it, i) => {
          const f = frame - (38 + i * 3);
          const sp = spring({ frame: Math.max(0, f), fps, config: { damping: 13, mass: 0.5 } });
          return (
            <div
              key={it.key}
              style={{
                width: 96,
                height: 96,
                borderRadius: 28,
                background: "#141A26",
                border: "2px solid rgba(255,255,255,0.10)",
                boxShadow: "0 14px 30px rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: f < 0 ? 0 : interpolate(f, [0, 4], [0, 1], clamp),
                transform: `translateY(${interpolate(sp, [0, 1], [20, 0])}px) scale(${interpolate(sp, [0, 1], [0.6, 1])})`,
              }}
            >
              <Img src={staticFile(it.avatar)} style={{ width: 70, height: 70, objectFit: "contain", borderRadius: 16 }} />
            </div>
          );
        })}
      </div>

      {/* word-by-word hook captions */}
      <div style={{ position: "absolute", inset: 0, opacity: interpolate(frame, [20, 24], [1, 0], clamp) }}>
        <WordCaption
          id="hook-cap-a"
          words={HOOK_CAP_A}
          start={0}
          step={4}
          top={1298}
          size={capSize}
        />
      </div>
      <WordCaption
        id="hook-cap-b"
        words={HOOK_CAP_B}
        start={24}
        step={6}
        top={1298}
        size={capSize}
      />

      <div style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center" }}>
        <FitText
          id="hook-micro"
          text="PRICES + STARS CHECKED DEC 30, 2026"
          maxWidth={940}
          safeBottom={1560}
          style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, letterSpacing: 3.4, color: "#5F6879" }}
        />
      </div>
    </AbsoluteFill>
  );
};
