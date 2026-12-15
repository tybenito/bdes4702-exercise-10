import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, continueRender, delayRender, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fitText } from "@remotion/layout-utils";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-ext-500.css";
import "@fontsource/inter/latin-ext-700.css";

export type WelcomeProps = { name: string; message: string };

const INK = "#191919";
const PAPER = "#f7f6f3";
const ACCENT = "#c2461f";

export const Welcome: React.FC<WelcomeProps> = ({ name, message }) => {
  const frame = useCurrentFrame();
  const { width, durationInFrames } = useVideoConfig();
  const [handle] = useState(() => delayRender("Loading Inter"));
  const [ready, setReady] = useState(false);

  // Text can only be measured after the font has loaded
  useEffect(() => {
    Promise.all([
      document.fonts.load("500 48px Inter", "Welcome " + message),
      document.fonts.load("700 160px Inter", name),
    ]).then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [handle, name, message]);

  if (!ready) return <AbsoluteFill style={{ backgroundColor: PAPER }} />;

  const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) } as const;
  const enter = (from: number) => {
    const t = interpolate(frame, [from, from + 20], [0, 1], ease);
    return { opacity: t, translate: `0px ${(1 - t) * 32}px` };
  };

  // Long names shrink to fit inside the margins
  const fitted = fitText({ text: name, withinWidth: width - 320, fontFamily: "Inter", fontWeight: 700, letterSpacing: "-0.02em" }).fontSize;
  const exit = interpolate(frame, [durationInFrames - 15, durationInFrames - 1], [1, 0], ease);

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, color: INK, fontFamily: "Inter" }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: exit }}>
        <div style={{ fontSize: 56, fontWeight: 500, ...enter(4) }}>Welcome,</div>
        <div style={{ fontSize: Math.min(fitted, 176), fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, whiteSpace: "nowrap", marginTop: 8, ...enter(14) }}>
          {name}
        </div>
        <div style={{ width: interpolate(frame, [30, 55], [0, 160], ease), height: 8, backgroundColor: ACCENT, margin: "40px 0" }} />
        <div style={{ fontSize: 44, fontWeight: 500, ...enter(42) }}>{message}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
