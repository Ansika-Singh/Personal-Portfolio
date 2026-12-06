"use client";
import React, { useEffect, useRef, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
}

const SPARKLE_COLORS = ["#F48FB1", "#FDE68A", "#FBCFE8", "#FB7185", "#E6B88A"];

export default function ButterflyCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const angleRef = useRef(-12);
  const visibleRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastSparkleRef = useRef(0);
  const sparkleIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("butterfly-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      const prevX = targetRef.current.x;
      const prevY = targetRef.current.y;
      targetRef.current = { x: e.clientX, y: e.clientY };

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      const dist = Math.hypot(dx, dy);

      if (dist > 2) {
        const rawAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        const clamped = Math.max(-35, Math.min(35, ((rawAngle + 180) % 360) - 180));
        angleRef.current = clamped * 0.65;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("a, button, [role='button'], input, textarea, select"));
      setHoveringInteractive(isInteractive);

      const now = performance.now();
      if (dist > 4 && now - lastSparkleRef.current > 38) {
        lastSparkleRef.current = now;
        const id = ++sparkleIdRef.current;
        const sparkle: Sparkle = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          dx: (Math.random() - 0.5) * 26,
          dy: -8 - Math.random() * 18,
          size: 5 + Math.random() * 6,
          color: SPARKLE_COLORS[id % SPARKLE_COLORS.length],
        };
        setSparkles((prev) => [...prev.slice(-16), sparkle]);
        window.setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 620);
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const onMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    const tick = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.28;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.28;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%) rotate(${angleRef.current}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("blur", onMouseLeave);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("butterfly-cursor-active");
      document.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("blur", onMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Sparkle Trail */}
      <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="butterfly-sparkle absolute"
            style={
              {
                left: `${s.x}px`,
                top: `${s.y}px`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                color: s.color,
                "--sparkle-dx": `${s.dx}px`,
                "--sparkle-dy": `${s.dy}px`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full drop-shadow-[0_0_6px_currentColor]">
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          </span>
        ))}
      </div>

      {/* Exploring Shinobu-style Butterfly Cursor */}
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        <div
          className={`butterfly-flutter transition-transform duration-150 ${
            hoveringInteractive ? "scale-125" : "scale-100"
          }`}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 40 40"
            fill="none"
            className="drop-shadow-[0_0_8px_rgba(244,143,177,0.75)]"
          >
            <defs>
              <linearGradient id="wingGradL" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBCFE8" />
                <stop offset="55%" stopColor="#F48FB1" />
                <stop offset="100%" stopColor="#9F1239" />
              </linearGradient>
              <linearGradient id="wingGradR" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBCFE8" />
                <stop offset="55%" stopColor="#F48FB1" />
                <stop offset="100%" stopColor="#9F1239" />
              </linearGradient>
            </defs>
            {/* Left Upper & Lower Wings */}
            <g className="butterfly-wing-left">
              <path
                d="M19 19C14 10 5 6 4 12C3 17 9 21 18 21Z"
                fill="url(#wingGradL)"
                stroke="#FFFBF5"
                strokeWidth="0.9"
              />
              <path
                d="M18 22C11 22 6 27 9 32C12 36 17 31 19 24Z"
                fill="url(#wingGradL)"
                fillOpacity="0.9"
                stroke="#FDE68A"
                strokeWidth="0.8"
              />
              <circle cx="9.5" cy="13.5" r="1.4" fill="#FFFBF5" opacity="0.85" />
            </g>
            {/* Right Upper & Lower Wings */}
            <g className="butterfly-wing-right">
              <path
                d="M21 19C26 10 35 6 36 12C37 17 31 21 22 21Z"
                fill="url(#wingGradR)"
                stroke="#FFFBF5"
                strokeWidth="0.9"
              />
              <path
                d="M22 22C29 22 34 27 31 32C28 36 23 31 21 24Z"
                fill="url(#wingGradR)"
                fillOpacity="0.9"
                stroke="#FDE68A"
                strokeWidth="0.8"
              />
              <circle cx="30.5" cy="13.5" r="1.4" fill="#FFFBF5" opacity="0.85" />
            </g>
            {/* Body & Antennae */}
            <rect x="19" y="14" width="2" height="13" rx="1" fill="#2A0D18" stroke="#FDE68A" strokeWidth="0.5" />
            <path d="M19.5 14C18 10 16.5 9 15 8.5" stroke="#FDE68A" strokeWidth="1" strokeLinecap="round" />
            <path d="M20.5 14C22 10 23.5 9 25 8.5" stroke="#FDE68A" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </>
  );
}
