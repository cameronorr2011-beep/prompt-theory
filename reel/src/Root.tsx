import React from "react";
import { Composition } from "remotion";
import { Reel } from "./Reel";
import { FPS, HEIGHT, TIMING, WIDTH } from "./data";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition id="Reel" component={Reel} durationInFrames={TIMING.total} fps={FPS} width={WIDTH} height={HEIGHT} />
  );
};
