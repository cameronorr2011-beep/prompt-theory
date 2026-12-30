import React, { useEffect, useRef } from "react";

// Layout box measured relative to the 1080x1920 composition root using layout offsets
// (offsetLeft/offsetTop are not affected by CSS transforms, so pop/scale animations never trip the audit).
const measure = (el: HTMLElement) => {
  const root = el.closest("[data-reel-root]") as HTMLElement | null;
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  return { left: x, top: y, right: x + width, bottom: y + height, width, height, hasRoot: Boolean(root) };
};

const report = (id: string, label: string, bad: string[]) => {
  if (bad.length > 0 && typeof console !== "undefined") {
    console.log(`QC_FAIL [${id}] \"${label}\" ${bad.join(" | ")}`);
  }
};

export const SAFE = { top: 104, bottom: 1570, left: 36, right: 1044 };

const useAudit = (id: string, label: string, check: (el: HTMLElement) => string[]) => {
  const ref = useRef<HTMLDivElement>(null);
  const checkRef = useRef(check);
  checkRef.current = check;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    // Wait one frame so the composition is mounted and laid out at full size before measuring.
    const raf = requestAnimationFrame(() => {
      if (cancelled || !el.isConnected) return;
      report(id, label, checkRef.current(el));
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  });
  return ref;
};

type FitProps = {
  id: string;
  text: string;
  maxWidth?: number;
  style?: React.CSSProperties;
  safeTop?: number;
  safeBottom?: number;
};

// Single-line text that must fit maxWidth and stay inside the safe area.
export const FitText: React.FC<FitProps> = ({ id, text, maxWidth = 10000, style, safeTop = SAFE.top, safeBottom = SAFE.bottom }) => {
  const ref = useAudit(id, text, (el) => {
    const bad: string[] = [];
    const w = el.scrollWidth;
    if (w > maxWidth + 0.5) bad.push(`text width ${Math.round(w)} > max ${maxWidth}`);
    const b = measure(el);
    if (!b.hasRoot) bad.push("composition root not found");
    if (b.left < SAFE.left - 0.5 || b.right > SAFE.right + 0.5) bad.push(`x ${b.left.toFixed(0)}..${b.right.toFixed(0)} outside ${SAFE.left}..${SAFE.right}`);
    if (b.top < safeTop - 0.5 || b.bottom > safeBottom + 0.5) bad.push(`y ${b.top.toFixed(0)}..${b.bottom.toFixed(0)} outside ${safeTop}..${safeBottom}`);
    return bad;
  });
  return (
    <div ref={ref} style={{ display: "inline-block", whiteSpace: "nowrap", ...style }}>
      {text}
    </div>
  );
};

type BoxProps = {
  id: string;
  label?: string;
  style?: React.CSSProperties;
  safeTop?: number;
  safeBottom?: number;
  opacity?: number;
  children?: React.ReactNode;
};

// Container check: no horizontal overflow and inside the safe area.
export const QcBox: React.FC<BoxProps> = ({ id, label = "", style, safeTop = SAFE.top, safeBottom = SAFE.bottom, opacity = 1, children }) => {
  const ref = useAudit(id, label, (el) => {
    const bad: string[] = [];
    if (el.scrollWidth > el.clientWidth + 1) bad.push(`scrollWidth ${el.scrollWidth} > clientWidth ${el.clientWidth}`);
    const b = measure(el);
    if (!b.hasRoot) bad.push("composition root not found");
    if (b.left < SAFE.left - 0.5 || b.right > SAFE.right + 0.5) bad.push(`x ${b.left.toFixed(0)}..${b.right.toFixed(0)} outside ${SAFE.left}..${SAFE.right}`);
    if (b.top < safeTop - 0.5 || b.bottom > safeBottom + 0.5) bad.push(`y ${b.top.toFixed(0)}..${b.bottom.toFixed(0)} outside ${safeTop}..${safeBottom}`);
    return bad;
  });
  return (
    <div ref={ref} style={{ position: "absolute", opacity, ...style }}>
      {children}
    </div>
  );
};
