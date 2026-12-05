"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidText } from "./LiquidText";

gsap.registerPlugin(ScrollTrigger);

const MORPH_SHAPES = [
  "M120,24 C172,18 220,62 214,116 C208,172 162,216 106,210 C52,204 16,154 22,100 C28,46 68,30 120,24 Z",
  "M122,16 C162,38 228,44 218,108 C210,158 188,214 124,218 C62,222 14,174 28,118 C40,70 76,-8 122,16 Z",
  "M116,28 C186,14 210,82 222,130 C234,178 156,222 104,202 C48,180 12,134 32,82 C48,40 66,38 116,28 Z",
];

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const sealPathRef = useRef<SVGPathElement>(null);
  const [shapeIdx, setShapeIdx] = useState(0);

  useEffect(() => {
    if (!sealPathRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    gsap.to(sealPathRef.current, {
      attr: { d: MORPH_SHAPES[shapeIdx] },
      duration: prefersReduced ? 0.01 : 0.75,
      ease: "elastic.out(1, 0.5)",
    });
  }, [shapeIdx]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".intro-line", {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      gsap.from(".intro-note", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
          once: true,
        },
      });

      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "bottom 45%",
            scrub: 1,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="introduction"
      className="relative w-full overflow-hidden bg-[#F7F4EC] py-24 sm:py-32 lg:py-40 px-5 sm:px-8 lg:px-14 border-b border-[#403047]/15"
    >
      {/* Organic pastel wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-[46%_54%_62%_38%/48%_42%_58%_52%] bg-[#F4E7B2]/45 blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Metadata Header */}
        <div className="mb-12 sm:mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-[#403047]/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase px-2.5 py-1 rounded-full border border-[#403047]/40 bg-[#A9C9D4]/35">
              SECTION 01
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#403047]/70">
              ABOUT ME — VINAY JOSHI
            </span>
          </div>
          <span className="font-[family-name:var(--font-hand)] text-xl text-[#607B56]">
            “understand the problem, engineer the solution”
          </span>
        </div>

        {/* Editorial Typographic Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-9 space-y-2 sm:space-y-3">
            <div className="overflow-hidden">
              <h2 className="intro-line font-[family-name:var(--font-grotesk)] font-bold uppercase tracking-[-0.04em] text-[clamp(2.8rem,8vw,6.8rem)] leading-[0.88] text-[#403047]">
                <LiquidText text="CURIOUS" accentColor="#607B56" />
              </h2>
            </div>

            <div className="overflow-hidden flex flex-wrap items-center gap-4 sm:gap-7">
              <span className="intro-line inline-flex items-center gap-3">
                <span className="writing-vertical rotate-180 font-mono text-[10px] tracking-[0.25em] uppercase text-[#F18B79]">
                  ABOUT ME
                </span>
                <span className="font-[family-name:var(--font-serif)] italic text-[clamp(3rem,8.8vw,7.4rem)] leading-[0.84] text-[#403047]">
                  <LiquidText text="mind." accentColor="#F18B79" />
                </span>
              </span>

              {/* Interactive morphing paper swatch */}
              <button
                type="button"
                onClick={() => setShapeIdx((s) => (s + 1) % MORPH_SHAPES.length)}
                data-cursor="bloom"
                aria-label="Morph interactive seal"
                className="intro-line group relative inline-flex h-20 w-24 sm:h-24 sm:w-28 items-center justify-center focus:outline-none"
              >
                <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
                  <path
                    ref={sealPathRef}
                    d={MORPH_SHAPES[0]}
                    fill="#B8A9D8"
                    fillOpacity="0.6"
                    stroke="#403047"
                    strokeWidth="2"
                    className="transition-colors duration-500 group-hover:fill-[#F18B79]/70"
                  />
                  <text
                    x="120"
                    y="124"
                    textAnchor="middle"
                    fill="#403047"
                    className="font-mono text-[17px] tracking-widest uppercase"
                  >
                    TAP
                  </text>
                </svg>
              </button>
            </div>

            <div className="overflow-hidden pt-1">
              <p className="intro-line font-[family-name:var(--font-condensed)] font-bold uppercase tracking-[0.015em] text-[clamp(2.9rem,8.5vw,7.2rem)] leading-[0.86] text-[#403047]">
                <span className="relative inline-block px-3 text-[#607B56]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 -rotate-1 bg-[#F4E7B2] border border-[#403047]/30"
                  />
                  ENGINEERING
                </span>{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal lowercase tracking-tight">
                  mindset.
                </span>
              </p>
            </div>
          </div>

          {/* Right Curatorial Essay Column + Scroll-drawn Botanical Ink Line */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-8 pt-2 lg:pt-8">
            <div className="intro-note space-y-4 border-l border-[#403047]/25 pl-5">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/60">
                ENGINEER PROFILE / 01
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#403047]/85">
                I&apos;m a Software Engineer who enjoys turning complex ideas into
                practical software solutions. I work across frontend and backend
                technologies, explore AI-powered applications, and continuously
                improve my engineering skills.
              </p>
              <p className="font-[family-name:var(--font-hand)] text-xl text-[#F18B79]">
                — Understand the problem. Engineer the solution. Make it better.
              </p>
            </div>

            <svg
              viewBox="0 0 220 140"
              className="w-full max-w-[220px] overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={pathRef}
                d="M12,120 C58,118 72,40 124,48 C176,56 156,112 206,86"
                stroke="#403047"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="124" cy="48" r="5" fill="#F4E7B2" stroke="#403047" />
              <circle cx="206" cy="86" r="4" fill="#607B56" stroke="#403047" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
