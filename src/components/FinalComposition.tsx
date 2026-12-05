"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidText } from "./LiquidText";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

export function FinalComposition() {
  const sectionRef = useRef<HTMLElement>(null);
  const bloomRef = useRef<SVGSVGElement>(null);
  const [seedState, setSeedState] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bloomRef.current) {
        gsap.fromTo(
          bloomRef.current,
          { scale: 0.78, rotation: -12 },
          {
            scale: 1.05,
            rotation: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "center center",
              scrub: 1.3,
            },
          }
        );
      }

      gsap.from(".finale-word", {
        y: 50,
        opacity: 0,
        duration: 1.05,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 68%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const palettes = [
    { outer: "#F4E7B2", mid: "#F18B79", inner: "#B8A9D8" },
    { outer: "#A9C9D4", mid: "#607B56", inner: "#F4E7B2" },
    { outer: "#B8A9D8", mid: "#F18B79", inner: "#A9C9D4" },
  ];
  const current = palettes[seedState % palettes.length];

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative min-h-[92svh] w-full overflow-hidden bg-[#F7F4EC] flex flex-col justify-between px-5 sm:px-8 lg:px-14 pt-20 pb-10"
    >
      {/* Top Archival Line */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#403047]/15 pb-4">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#403047]/70">
          SECTION 06 · CONTACT &amp; COLLABORATION
        </span>
        <span className="font-[family-name:var(--font-hand)] text-xl text-[#607B56]">
          have an idea? let&apos;s talk
        </span>
      </div>

      {/* Central Full-Screen Organic Artwork + Monumental Headline */}
      <div className="relative z-20 my-auto py-16 flex flex-col items-center justify-center text-center">
        {/* Animated Organic Botanical Mandala */}
        <button
          type="button"
          onClick={() => setSeedState((s) => s + 1)}
          data-cursor="bloom"
          aria-label="Shift finale organic illustration palette"
          className="group relative flex items-center justify-center focus:outline-none"
        >
          <svg
            ref={bloomRef}
            viewBox="0 0 500 500"
            className="w-[290px] sm:w-[420px] lg:w-[500px] h-[290px] sm:h-[420px] lg:h-[500px] overflow-visible will-change-transform"
          >
            <path
              d="M250,35 C340,25 445,105 452,215 C460,335 375,455 245,462 C115,468 42,355 48,235 C54,118 150,45 250,35 Z"
              fill={current.outer}
              fillOpacity="0.72"
              stroke="#403047"
              strokeWidth="1.8"
              className="transition-colors duration-700"
            />
            <path
              d="M255,95 C325,88 395,155 388,242 C380,330 315,392 238,386 C158,380 105,310 112,226 C118,145 182,102 255,95 Z"
              fill={current.mid}
              fillOpacity="0.75"
              stroke="#403047"
              strokeWidth="1.6"
              className="transition-colors duration-700 group-hover:rotate-6 origin-center"
            />
            <path
              d="M248,168 C295,164 334,205 328,255 C322,306 280,342 232,334 C186,326 164,282 172,235 C180,190 206,172 248,168 Z"
              fill={current.inner}
              fillOpacity="0.88"
              stroke="#403047"
              strokeWidth="1.5"
              className="transition-colors duration-700"
            />
            <circle
              cx="250"
              cy="250"
              r="18"
              fill="#F7F4EC"
              stroke="#403047"
              strokeWidth="1.6"
            />
          </svg>

          {/* Headline overlaid cleanly across the artwork */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="flex flex-col items-center">
              <span className="finale-word pointer-events-auto font-[family-name:var(--font-grotesk)] font-bold uppercase tracking-[-0.04em] text-[clamp(3.2rem,10vw,8.4rem)] leading-[0.86] text-[#403047]">
                <LiquidText text="LET'S" accentColor="#607B56" />
              </span>
              <span className="finale-word pointer-events-auto font-[family-name:var(--font-serif)] italic text-[clamp(3.6rem,11.5vw,9.4rem)] leading-[0.84] text-[#403047] -mt-2">
                <LiquidText text="engineer." accentColor="#F18B79" />
              </span>
            </h2>
          </div>
        </button>

        <p className="mt-6 font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/75">
          HAVE AN IDEA? LET&apos;S ENGINEER SOMETHING GREAT.
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#403047]/80">
          I&apos;m always interested in interesting engineering challenges,
          meaningful projects, and opportunities to collaborate.
        </p>
        <div className="mt-6">
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => setSeedState((s) => s + 1)}
              className="inline-flex items-center gap-3 rounded-full border border-[#403047] bg-[#F4E7B2] px-6 py-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#403047] hover:bg-[#403047] hover:text-[#F7F4EC] transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <span aria-hidden="true">→</span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Minimal Portfolio Footer */}
      <div className="relative z-20 border-t border-[#403047]/20 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-[family-name:var(--font-serif)] italic text-2xl text-[#403047]">
            Vinay Joshi — Software Engineer
          </p>
          <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#403047]/65">
            FRONTEND · FULL STACK · GENERATIVE AI · SOFTWARE ENGINEERING
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.16em] uppercase">
          <a href="#introduction" className="hover:text-[#F18B79] transition-colors">
            01 About
          </a>
          <a href="#gallery" className="hover:text-[#607B56] transition-colors">
            02 Projects
          </a>
          <a href="#laboratory" className="hover:text-[#B8A9D8] transition-colors">
            03 Skills
          </a>
          <a href="#garden" className="hover:text-[#607B56] transition-colors">
            04 Journey
          </a>
          <Magnetic strength={0.25}>
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-[#403047] bg-[#F4E7B2] px-4 py-2 text-[#403047] hover:bg-[#403047] hover:text-[#F7F4EC] transition-colors"
            >
              <span>Return to Top</span>
              <span aria-hidden="true">↑</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
