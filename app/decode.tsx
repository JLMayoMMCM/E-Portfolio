"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789/#+";

// Scrambles letters left-to-right into the real text the first time it scrolls into view.
// Screen readers get the plain text; reduced-motion users never see the effect.
export function Decode({ text, ms = 700 }: { text: string; ms?: number }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / ms), n = Math.floor(p * text.length);
        setOut(text.slice(0, n) + [...text.slice(n)]
          .map((c) => (/[a-z0-9]/i.test(c) ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : c)).join(""));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text, ms]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden>{out}</span>
    </>
  );
}
