"use client";
import React from "react";

export function SakuraIcon({ className = "w-4 h-4 text-[#C83E59]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.2c1.1 2.2 1.8 4.1 1.2 5.9 1.9-.6 3.9-.1 5.9 1-1.3 1.9-2.8 3.2-4.6 3.6 1.5 1.1 2.4 2.9 2.6 5.2-2.2-.3-4-1.2-5.1-2.8-1.1 1.6-2.9 2.5-5.1 2.8.2-2.3 1.1-4.1 2.6-5.2-1.8-.4-3.3-1.7-4.6-3.6 2-1.1 4-1.6 5.9-1-.6-1.8.1-3.7 1.2-5.9Z" />
      <circle cx="12" cy="11.5" r="1.4" fill="#FDE68A" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-6 sm:mb-10">
      {eyebrow && (
        <div className="flex items-center gap-2 mb-2">
          <SakuraIcon className={`w-3.5 h-3.5 ${dark ? "text-[#F48FB1]" : "text-[#BE2B46]"}`} />
          <span
            className={`text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase ${
              dark ? "text-[#E6B88A]" : "text-[#9F1239]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h3
        className={`font-serif text-2xl sm:text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3 ${
          dark ? "text-[#FBF5EC]" : "text-[#1E1216]"
        }`}
      >
        <span
          className={`w-8 sm:w-12 h-[2px] ${
            dark
              ? "bg-gradient-to-r from-[#E11D48] via-[#F48FB1] to-[#E6B88A]"
              : "bg-gradient-to-r from-[#9F1239] via-[#D94664] to-[#C59B6D]"
          }`}
        />
        <span>{title}</span>
      </h3>
    </div>
  );
}

export function BrushDivider({
  toDark = false,
}: {
  toDark?: boolean;
}) {
  const fill = toDark ? "#140A0E" : "#F6EDE2";
  return (
    <div className="w-full overflow-hidden leading-none select-none pointer-events-none -my-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-14 block"
      >
        <path
          d="M0,28 C160,64 310,4 520,34 C720,62 920,10 1130,38 C1280,58 1380,22 1440,30 L1440,72 L0,72 Z"
          fill={fill}
        />
        <path
          d="M0,38 C220,12 410,60 660,26 C890,-4 1140,56 1440,22"
          fill="none"
          stroke={toDark ? "rgba(225,29,72,0.45)" : "rgba(159,18,57,0.28)"}
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export function SeigaihaPattern({ id = "seigaiha", opacity = 0.14 }: { id?: string; opacity?: number }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full"
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="60" height="30" patternUnits="userSpaceOnUse">
          <path
            d="M0 30 A30 30 0 0 1 60 30 M10 30 A20 20 0 0 1 50 30 M20 30 A10 10 0 0 1 40 30 M-30 15 A30 30 0 0 1 30 15 M30 15 A30 30 0 0 1 90 15 M-20 15 A20 20 0 0 1 20 15 M40 15 A20 20 0 0 1 80 15"
            fill="none"
            stroke="#C83E59"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function HeroDemonSlayerBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
      {/* Crimson Moon */}
      <div className="absolute -top-12 right-[6%] sm:right-[12%] w-52 h-52 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-[radial-gradient(circle,#FCA5A5_0%,#E11D48_38%,#881337_70%,transparent_74%)] opacity-55 blur-[2px] shadow-[0_0_120px_rgba(225,29,72,0.55)]" />
      <div className="absolute -top-8 right-[8%] sm:right-[14%] w-44 h-44 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full bg-[radial-gradient(circle,rgba(254,226,226,0.55)_0%,rgba(225,29,72,0.2)_55%,transparent_75%)]" />

      {/* Distant Pagoda & Torii Gate silhouette */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 w-full h-56 sm:h-72 md:h-80 opacity-45"
      >
        <defs>
          <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#881337" stopOpacity="0" />
            <stop offset="100%" stopColor="#12080C" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Mountain ridge */}
        <path
          d="M0,340 L180,250 L360,310 L560,220 L740,295 L960,210 L1180,290 L1320,235 L1440,280 L1440,420 L0,420 Z"
          fill="#260C14"
        />
        {/* Torii Gate */}
        <g transform="translate(880,190)" fill="#18070C">
          <rect x="0" y="12" width="160" height="12" rx="4" />
          <rect x="14" y="34" width="132" height="8" rx="2" />
          <rect x="30" y="20" width="12" height="115" />
          <rect x="118" y="20" width="12" height="115" />
          <rect x="74" y="14" width="12" height="22" />
        </g>
        {/* Pagoda silhouette */}
        <g transform="translate(470,130)" fill="#1B080E">
          <rect x="44" y="0" width="4" height="32" />
          <polygon points="22,42 70,42 46,24" />
          <polygon points="16,68 76,68 46,48" />
          <polygon points="12,96 80,96 46,74" />
          <rect x="26" y="42" width="40" height="86" />
        </g>
        <rect width="1440" height="420" fill="url(#mistGrad)" />
      </svg>

      {/* Corner Sakura Clusters */}
      <div className="absolute top-6 left-4 sm:left-10 flex gap-3 opacity-80">
        <SakuraIcon className="w-6 h-6 sm:w-8 sm:h-8 text-[#F48FB1] rotate-12" />
        <SakuraIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#FBCFE8] -rotate-12 mt-4" />
      </div>
      <div className="absolute top-16 right-4 sm:right-12 flex gap-2 opacity-80">
        <SakuraIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[#FBCFE8] -rotate-12" />
        <SakuraIcon className="w-4 h-4 text-[#E11D48] rotate-45 mt-5" />
      </div>
    </div>
  );
}

export function SeigaihaWaveDivider() {
  return (
    <div className="relative w-full h-24 sm:h-36 md:h-44 overflow-hidden select-none pointer-events-none -mb-px" aria-hidden="true">
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="w-full h-full block">
        <defs>
          <pattern id="wave-crest" width="72" height="36" patternUnits="userSpaceOnUse">
            <circle cx="36" cy="36" r="34" fill="#9F1239" stroke="#F8EDE3" strokeOpacity="0.22" strokeWidth="1.5" />
            <circle cx="36" cy="36" r="24" fill="#6D0E29" stroke="#F8EDE3" strokeOpacity="0.18" strokeWidth="1.2" />
            <circle cx="36" cy="36" r="14" fill="#3B0817" stroke="#E6B88A" strokeOpacity="0.25" strokeWidth="1.2" />
            <circle cx="0" cy="18" r="34" fill="#881337" stroke="#F8EDE3" strokeOpacity="0.2" strokeWidth="1.5" />
            <circle cx="72" cy="18" r="34" fill="#881337" stroke="#F8EDE3" strokeOpacity="0.2" strokeWidth="1.5" />
            <circle cx="0" cy="18" r="22" fill="#4C0B1E" stroke="#F8EDE3" strokeOpacity="0.15" strokeWidth="1.2" />
            <circle cx="72" cy="18" r="22" fill="#4C0B1E" stroke="#F8EDE3" strokeOpacity="0.15" strokeWidth="1.2" />
          </pattern>
        </defs>
        <path
          d="M0,45 C140,120 310,135 510,118 C720,100 940,150 1160,124 C1310,106 1395,70 1440,54 L1440,180 L0,180 Z"
          fill="url(#wave-crest)"
        />
        <path
          d="M0,88 C190,150 420,145 690,136 C950,128 1190,162 1440,108 L1440,180 L0,180 Z"
          fill="#17090E"
          fillOpacity="0.88"
        />
      </svg>
    </div>
  );
}

export function CorpsSeal({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#C83E59]/70 bg-[#1B0910] text-[#F8EDE3] shadow-[0_0_24px_rgba(225,29,72,0.3)] select-none ${className}`}
      title="Demon Slayer Corps Crest — 滅"
      aria-hidden="true"
    >
      <span className="font-serif font-black text-xl sm:text-2xl tracking-tight text-[#F48FB1]">滅</span>
    </div>
  );
}

const HERO_PETALS = [
  { left: "14%", top: "4%", dur: "11s", delay: "0s", size: 12 },
  { left: "34%", top: "2%", dur: "13s", delay: "2.2s", size: 10 },
  { left: "56%", top: "8%", dur: "10s", delay: "4.1s", size: 13 },
  { left: "72%", top: "5%", dur: "12s", delay: "1.4s", size: 11 },
  { left: "88%", top: "10%", dur: "9.5s", delay: "3.3s", size: 14 },
  { left: "24%", top: "14%", dur: "14s", delay: "5.5s", size: 9 },
  { left: "64%", top: "12%", dur: "11.5s", delay: "6.4s", size: 11 },
  { left: "94%", top: "4%", dur: "12.5s", delay: "2.8s", size: 12 },
];

export function HeroAmbientEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Gentle breathing glow over the Crimson Full Moon */}
      <div className="moon-breathe hidden md:block absolute -top-12 right-[6%] w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,143,177,0.36)_0%,rgba(225,29,72,0.18)_45%,transparent_72%)] blur-2xl" />

      {/* Subtle drifting sakura petals */}
      {HERO_PETALS.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="sakura-petal-drift absolute text-[#F48FB1]"
          style={
            {
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              "--petal-dur": p.dur,
              "--petal-delay": p.delay,
            } as React.CSSProperties
          }
          fill="currentColor"
        >
          <path d="M12 2C16.5 6.2 19 11 16.5 16.5C14.8 20 11.2 21.5 8 19.5C5.2 17.7 5.5 13.5 7.6 9.5C9 6.8 10.6 4.2 12 2Z" />
        </svg>
      ))}
    </div>
  );
}

export function WashiSectionBackdrop({
  id,
  showGreatWave = false,
}: {
  id: string;
  showGreatWave?: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle Washi Paper Grain + Embossed Seigaiha */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.11]">
        <defs>
          <pattern id={`washi-wave-${id}`} width="64" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M0 32 A32 32 0 0 1 64 32 M10 32 A22 22 0 0 1 54 32 M20 32 A12 12 0 0 1 44 32 M-32 16 A32 32 0 0 1 32 16 M32 16 A32 32 0 0 1 96 16"
              fill="none"
              stroke="#B88B72"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#washi-wave-${id})`} />
      </svg>

      {/* Top-Left Japanese Kumo (Cloud) + Sakura Accent */}
      <svg
        viewBox="0 0 260 120"
        className="absolute top-0 left-0 w-44 sm:w-64 opacity-35 text-[#C7A089]"
        fill="currentColor"
      >
        <path d="M0,0 L210,0 C195,22 165,24 142,20 C128,44 95,52 68,42 C48,64 18,62 0,50 Z" />
        <path
          d="M12,32 Q55,14 98,32 T176,28"
          fill="none"
          stroke="#9F1239"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </svg>

      {/* Top-Right Crimson Seigaiha Corner Fan */}
      <svg viewBox="0 0 220 220" className="absolute -top-6 -right-6 w-40 sm:w-56 opacity-25">
        <circle cx="220" cy="0" r="175" fill="none" stroke="#9F1239" strokeWidth="2" />
        <circle cx="220" cy="0" r="145" fill="none" stroke="#BE2B46" strokeWidth="1.5" />
        <circle cx="220" cy="0" r="115" fill="none" stroke="#C59B6D" strokeWidth="1.5" />
        <circle cx="220" cy="0" r="85" fill="none" stroke="#9F1239" strokeWidth="1.5" />
      </svg>

      {/* Corner Sakura Blossoms */}
      <div className="hidden sm:flex items-center gap-2 absolute top-6 right-8 opacity-65">
        <SakuraIcon className="w-6 h-6 text-[#C83E59] rotate-12" />
        <SakuraIcon className="w-4 h-4 text-[#F48FB1] -rotate-12 mt-4" />
      </div>
      <div className="hidden sm:flex items-center gap-2 absolute bottom-8 right-10 opacity-50">
        <SakuraIcon className="w-5 h-5 text-[#9F1239] -rotate-12" />
        <SakuraIcon className="w-3.5 h-3.5 text-[#D94664] rotate-45 -mt-3" />
      </div>

      {/* Optional Water-Breathing Great Wave Crest on Bottom-Left */}
      {showGreatWave && (
        <svg
          viewBox="0 0 360 180"
          className="absolute bottom-0 left-0 w-56 sm:w-80 md:w-96 opacity-35"
          fill="none"
        >
          <path
            d="M0,180 L0,92 C42,60 88,40 138,52 C172,60 184,84 168,98 C154,110 130,104 124,90 C140,94 148,80 136,72 C104,54 58,86 42,126 C76,102 122,94 166,112 C210,130 258,120 310,148 L360,180 Z"
            fill="#1E3A5F"
          />
          <path
            d="M12,135 C58,95 112,86 164,108 C214,128 264,124 318,154"
            stroke="#F8EDE3"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="152" cy="48" r="3" fill="#1E3A5F" />
          <circle cx="172" cy="56" r="2.5" fill="#1E3A5F" />
          <circle cx="186" cy="70" r="2" fill="#9F1239" />
        </svg>
      )}
    </div>
  );
}

export function CrimsonNightBackdrop({ id }: { id: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <SeigaihaPattern id={id} opacity={0.18} />
      {/* Crimson & Gold radial glows */}
      <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.22)_0%,transparent_70%)] blur-2xl" />
      <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(230,184,138,0.14)_0%,transparent_70%)] blur-2xl" />

      {/* Crimson-Gold Corner Seigaiha Medallions */}
      <svg viewBox="0 0 220 220" className="hidden sm:block absolute -top-4 -left-4 w-44 opacity-30">
        <circle cx="0" cy="0" r="170" fill="none" stroke="#E11D48" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="135" fill="none" stroke="#E6B88A" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="100" fill="none" stroke="#F48FB1" strokeWidth="1.2" />
      </svg>
      <svg viewBox="0 0 220 220" className="hidden sm:block absolute -bottom-4 -right-4 w-48 opacity-30">
        <circle cx="220" cy="220" r="170" fill="none" stroke="#E11D48" strokeWidth="1.5" />
        <circle cx="220" cy="220" r="135" fill="none" stroke="#E6B88A" strokeWidth="1.2" />
        <circle cx="220" cy="220" r="100" fill="none" stroke="#F48FB1" strokeWidth="1.2" />
      </svg>

      {/* Subtle Tanjiro Ichimatsu (Emerald & Obsidian) Top Edge Trim */}
      <div
        className="absolute top-0 inset-x-0 h-1.5 opacity-45"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #10B981 0 18px, #0D0508 18px 36px)",
        }}
      />
    </div>
  );
}
