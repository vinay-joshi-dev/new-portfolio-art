"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidText } from "./LiquidText";

gsap.registerPlugin(ScrollTrigger);

interface BotanicalSpecimen {
  id: string;
  latin: string;
  common: string;
  habitat: string;
  behavior: string;
  color: string;
  accent: string;
  shape: "calyx" | "fern" | "tendril" | "orchid";
}

const SPECIMENS: BotanicalSpecimen[] = [
  {
    id: "frontend-engineering",
    latin: "01 · UI & Performance",
    common: "Frontend Engineering",
    habitat: "React.js · Next.js · TypeScript",
    behavior:
      "Building responsive interfaces, modern web experiences, and performance-focused applications.",
    color: "#F4E7B2",
    accent: "#F18B79",
    shape: "calyx",
  },
  {
    id: "full-stack-development",
    latin: "02 · APIs & Real-Time",
    common: "Full Stack Development",
    habitat: "Node.js · Express · MongoDB · Socket.io",
    behavior:
      "Exploring backend architecture, REST APIs, databases, authentication, and real-time systems.",
    color: "#607B56",
    accent: "#A9C9D4",
    shape: "fern",
  },
  {
    id: "artificial-intelligence",
    latin: "03 · LLMs & Automation",
    common: "Artificial Intelligence",
    habitat: "Gemini · Groq · LangChain.js",
    behavior:
      "Building applications that integrate LLMs, AI APIs, and intelligent automation.",
    color: "#B8A9D8",
    accent: "#F4E7B2",
    shape: "tendril",
  },
  {
    id: "software-engineering",
    latin: "04 · Architecture & Craft",
    common: "Software Engineering",
    habitat: "Problem Solving & Code Quality",
    behavior:
      "Continuously improving problem-solving, software architecture, code quality, and engineering practices.",
    color: "#A9C9D4",
    accent: "#F18B79",
    shape: "orchid",
  },
];

export function ImpossibleGarden() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(SPECIMENS[0].id);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [bloomCount, setBloomCount] = useState(1);

  const activeSpecimen =
    SPECIMENS.find((s) => s.id === activeId) ?? SPECIMENS[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".garden-layer").forEach((layer) => {
        const depth = Number(layer.dataset.depth || "0");
        gsap.to(layer, {
          y: depth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelectSpecimen = (id: string) => {
    setActiveId(id);
    setBloomCount((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="garden"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointerOffset({ x: nx * 14, y: ny * 14 });
      }}
      className="relative w-full overflow-hidden bg-[#A9C9D4]/28 py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-14 border-b border-[#403047]/15"
    >
      {/* Background Parallax Conservatory Silhouettes */}
      <div
        aria-hidden="true"
        className="garden-layer pointer-events-none absolute -top-12 -left-16 w-[380px] opacity-30"
        data-depth="-65"
      >
        <svg viewBox="0 0 320 380" fill="none">
          <path
            d="M40,360 C55,210 135,120 265,30"
            stroke="#607B56"
            strokeWidth="2.5"
          />
          <ellipse
            cx="155"
            cy="185"
            rx="72"
            ry="32"
            transform="rotate(-38 155 185)"
            fill="#607B56"
            fillOpacity="0.45"
          />
          <ellipse
            cx="215"
            cy="115"
            rx="56"
            ry="24"
            transform="rotate(-24 215 115)"
            fill="#F4E7B2"
            fillOpacity="0.8"
          />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="garden-layer pointer-events-none absolute -bottom-16 -right-12 w-[360px] opacity-35"
        data-depth="55"
      >
        <svg viewBox="0 0 320 320" fill="none">
          <path
            d="M270,300 C240,180 185,120 70,55"
            stroke="#403047"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="135" cy="140" r="68" fill="#B8A9D8" fillOpacity="0.45" />
          <circle cx="95" cy="80" r="36" fill="#F18B79" fillOpacity="0.5" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#403047]/20 pb-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#607B56] block mb-3">
              SECTION 05 · MY JOURNEY &amp; CERTIFICATIONS
            </span>
            <h2 className="font-[family-name:var(--font-grotesk)] font-bold tracking-[-0.04em] text-[clamp(2.5rem,6.5vw,5.4rem)] leading-[0.9] text-[#403047]">
              MY ENGINEERING{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#607B56]">
                <LiquidText text="Journey" accentColor="#F18B79" />
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-[#403047]/35 bg-[#F7F4EC]/85 px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#F18B79]" />
            <span>CHAPTERS EXPLORED: {bloomCount}</span>
          </div>
        </div>

        {/* Interactive Conservatory Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Interactive Botanical Specimens Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SPECIMENS.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSpecimen(item.id)}
                  data-cursor="bloom"
                  aria-pressed={isSelected}
                  className={`group relative text-left p-6 border border-[#403047] transition-all duration-500 ${
                    isSelected
                      ? "bg-[#F7F4EC] shadow-[6px_6px_0px_#403047] -translate-y-1"
                      : "bg-[#F7F4EC]/75 hover:bg-[#F7F4EC] hover:-translate-y-1"
                  }`}
                  style={{
                    transform: isSelected
                      ? `translate(${pointerOffset.x * 0.15}px, ${pointerOffset.y * 0.15}px)`
                      : undefined,
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#403047]/60">
                      STAGE № 0{idx + 1}
                    </span>
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#403047]"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>

                  {/* Botanical SVG Illustration */}
                  <div className="h-40 flex items-center justify-center my-2">
                    <svg
                      viewBox="0 0 180 180"
                      className="h-full w-full overflow-visible transition-transform duration-700 group-hover:scale-105"
                      fill="none"
                      aria-hidden="true"
                    >
                      {item.shape === "calyx" && (
                        <g
                          style={{
                            transform: `rotate(${pointerOffset.x * 0.35}deg)`,
                            transformOrigin: "90px 150px",
                            transition: "transform 0.4s ease-out",
                          }}
                        >
                          <path
                            d="M90,158 C88,120 92,90 90,62"
                            stroke="#403047"
                            strokeWidth="2.2"
                          />
                          <path
                            d="M90,72 C55,58 42,26 68,20 C88,16 94,45 90,72 Z"
                            fill={item.color}
                            stroke="#403047"
                            strokeWidth="1.8"
                          />
                          <path
                            d="M90,72 C125,58 138,26 112,20 C92,16 86,45 90,72 Z"
                            fill={item.accent}
                            fillOpacity="0.88"
                            stroke="#403047"
                            strokeWidth="1.8"
                          />
                          <circle cx="90" cy="48" r="10" fill="#F7F4EC" stroke="#403047" strokeWidth="1.5" />
                        </g>
                      )}

                      {item.shape === "fern" && (
                        <g
                          style={{
                            transform: `rotate(${pointerOffset.y * 0.35}deg)`,
                            transformOrigin: "90px 155px",
                            transition: "transform 0.4s ease-out",
                          }}
                        >
                          <path
                            d="M90,158 C85,105 98,55 128,26"
                            stroke="#403047"
                            strokeWidth="2.2"
                          />
                          <ellipse cx="75" cy="112" rx="22" ry="10" transform="rotate(-28 75 112)" fill={item.color} stroke="#403047" strokeWidth="1.6" />
                          <ellipse cx="110" cy="94" rx="22" ry="10" transform="rotate(24 110 94)" fill={item.accent} stroke="#403047" strokeWidth="1.6" />
                          <ellipse cx="86" cy="70" rx="18" ry="9" transform="rotate(-32 86 70)" fill={item.color} stroke="#403047" strokeWidth="1.6" />
                          <circle cx="128" cy="26" r="12" fill="#F4E7B2" stroke="#403047" strokeWidth="1.6" />
                        </g>
                      )}

                      {item.shape === "tendril" && (
                        <g
                          style={{
                            transform: `rotate(${-pointerOffset.x * 0.35}deg)`,
                            transformOrigin: "90px 95px",
                            transition: "transform 0.4s ease-out",
                          }}
                        >
                          <path
                            d="M45,150 C30,90 75,32 122,50 C158,64 148,116 112,114 C82,112 78,78 102,72"
                            stroke="#403047"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <circle cx="102" cy="72" r="22" fill={item.color} fillOpacity="0.85" stroke="#403047" strokeWidth="1.8" />
                          <circle cx="62" cy="118" r="14" fill={item.accent} stroke="#403047" strokeWidth="1.6" />
                        </g>
                      )}

                      {item.shape === "orchid" && (
                        <g
                          style={{
                            transform: `translateY(${pointerOffset.y * 0.25}px)`,
                            transition: "transform 0.4s ease-out",
                          }}
                        >
                          <path
                            d="M90,26 C115,44 134,82 114,116 C98,142 82,142 66,116 C46,82 65,44 90,26 Z"
                            fill={item.color}
                            stroke="#403047"
                            strokeWidth="1.8"
                          />
                          <path
                            d="M90,62 C110,72 118,98 90,118 C62,98 70,72 90,62 Z"
                            fill={item.accent}
                            stroke="#403047"
                            strokeWidth="1.6"
                          />
                          <circle cx="90" cy="88" r="7" fill="#F4E7B2" stroke="#403047" strokeWidth="1.5" />
                        </g>
                      )}
                    </svg>
                  </div>

                  <h3 className="font-[family-name:var(--font-serif)] italic text-2xl text-[#403047]">
                    {item.common}
                  </h3>
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#403047]/65 mt-0.5">
                    {item.latin}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Field Journal Dossier Panel */}
          <aside className="lg:col-span-5 bg-[#F7F4EC] ink-frame p-7 sm:p-10 space-y-6">
            <div className="flex items-center justify-between border-b border-[#403047]/15 pb-4">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#607B56]">
                ENGINEERING JOURNAL &amp; CERTIFICATIONS
              </span>
              <span
                className="px-3 py-1 rounded-full font-mono text-[10px] border border-[#403047]"
                style={{ backgroundColor: activeSpecimen.color }}
              >
                ACTIVE
              </span>
            </div>

            <div>
              <h3 className="font-[family-name:var(--font-serif)] italic text-4xl sm:text-5xl text-[#403047] leading-none">
                {activeSpecimen.common}
              </h3>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#403047]/65 mt-2">
                {activeSpecimen.latin} — {activeSpecimen.habitat}
              </p>
            </div>

            <p className="text-base leading-relaxed text-[#403047]/85">
              {activeSpecimen.behavior}
            </p>

            <div className="border-t border-dashed border-[#403047]/30 pt-5 space-y-2">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#403047]/70">
                CERTIFICATIONS: AWS Cloud Practitioner · Microsoft Azure Fundamentals (AZ-900) · Google Cloud Generative AI · Oracle Prompt Engineering · McKinsey Forward Program
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="font-[family-name:var(--font-hand)] text-2xl text-[#F18B79]">
                  select a stage to inspect focus
                </span>
                <span className="font-mono text-[11px] text-[#403047]/65">
                  VINAY JOSHI
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
