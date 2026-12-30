import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import "@fontsource/anton/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import { Background } from "./components/Background";
import { EndCard } from "./components/EndCard";
import { Header } from "./components/Header";
import { Hook } from "./components/Hook";
import { ItemScene } from "./components/ItemScene";
import { FONT_BODY, clamp } from "./theme";
import { ITEMS, TIMING, endStart, itemStart } from "./data";

// 0 = paid (red glow), 1 = free (lime glow). Drives the background accent through the timeline.
const phaseAt = (f: number): number => {
  const end = endStart();
  if (f < TIMING.hook) {
    return interpolate(f, [20, 46], [0, 1], clamp);
  }
  if (f < end) {
    const l = (f - TIMING.hook) % TIMING.item;
    if (l < TIMING.toggleStart) return 0;
    if (l < TIMING.flipEnd) return interpolate(l, [TIMING.toggleStart, TIMING.flipEnd], [0, 1], clamp);
    if (l < TIMING.item - 8) return 1;
    return interpolate(l, [TIMING.item - 8, TIMING.item], [1, 0], clamp);
  }
  return 1;
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Waiting for fonts"));

  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);

  return (
    <AbsoluteFill data-reel-root style={{ backgroundColor: "#07090F", fontFamily: FONT_BODY }}>
      <Background frame={frame} phase={phaseAt(frame)} />

      <Sequence from={0} durationInFrames={TIMING.hook}>
        <Hook />
      </Sequence>

      {ITEMS.map((_, i) => (
        <Sequence key={i} from={itemStart(i)} durationInFrames={TIMING.item}>
          <ItemScene index={i} />
        </Sequence>
      ))}

      <Sequence from={endStart()} durationInFrames={TIMING.end}>
        <EndCard />
      </Sequence>

      <Header />

      <Audio src={staticFile("audio/aura_farming_edit.m4a")} volume={1} />
    </AbsoluteFill>
  );
};
