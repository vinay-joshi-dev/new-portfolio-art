"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LiquidText } from "./LiquidText";

gsap.registerPlugin(ScrollTrigger);

export function ShapeOfThings() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const focalWordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (row1Ref.current) {
        gsap.fromTo(
          row1Ref.current,
          { xPercent: -4 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      }

      if (row2Ref.current) {
        gsap.fromTo(
          row2Ref.current,
          { xPercent: 6 },
          {
            xPercent: -9,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      }

      if (row3Ref.current) {
        gsap.fromTo(
          row3Ref.current,
          { letterSpacing: "-0.04em", xPercent: -3 },
          {
            letterSpacing: "0.08em",
            xPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }

      if (focalWordRef.current) {
        gsap.fromTo(
          focalWordRef.current,
          { scale: 0.9, rotation: -3 },
          {
            scale: 1.06,
            rotation: 2,
            ease: "none",
            scrollTrigger: {
              trigger: focalWordRef.current,
              start: "top 85%",
              end: "bottom 25%",
              scrub: 1.2,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="syntax"
      className="relative w-full overflow-hidden bg-[#403047] text-[#F7F4EC] py-24 sm:py-32 lg:py-40 border-b border-[#F7F4EC]/15"
    >
      {/* Delicate Background Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F7F4EC 1px, transparent 1px), linear-gradient(to bottom, #F7F4EC 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-14 mb-16 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#F4E7B2] block mb-3">
            SECTION 04 · ENGINEERING PHILOSOPHY
          </span>
          <h2 className="font-[family-name:var(--font-grotesk)] font-bold text-3xl sm:text-5xl tracking-tight text-[#F7F4EC]">
            THINK DEEPLY. BUILD SMARTLY.{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#A9C9D4]">
              Engineer Better.
            </span>
          </h2>
        </div>
        <p className="max-w-xs font-mono text-[11px] leading-relaxed text-[#F7F4EC]/75">
          Great software is not just about writing code. It is about
          understanding problems, designing reliable systems, creating intuitive
          experiences, and continuously improving the solution.
        </p>
      </div>

      {/* Scroll-Choreographed Kinetic Typography Rows */}
      <div className="relative space-y-6 sm:space-y-8 select-none overflow-hidden py-4">
        {/* Row 1 */}
        <div
          ref={row1Ref}
          className="flex items-baseline gap-6 sm:gap-10 whitespace-nowrap will-change-transform px-4"
        >
          <span className="font-[family-name:var(--font-grotesk)] font-bold uppercase text-[clamp(3rem,9vw,7.5rem)] leading-none text-[#F4E7B2]">
            <LiquidText text="PROBLEM SOLVING" accentColor="#F18B79" />
          </span>
          <span className="font-mono text-xs tracking-[0.3em] text-[#A9C9D4]">
            [01]
          </span>
          <span className="font-[family-name:var(--font-serif)] italic text-[clamp(3.2rem,9.5vw,8rem)] leading-none text-[#F7F4EC]">
            understand
          </span>
          <span className="inline-block h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-[#F18B79]" />
          <span className="font-[family-name:var(--font-condensed)] font-bold uppercase text-[clamp(3rem,9vw,7.5rem)] leading-none text-[#B8A9D8]">
            CLEAN ENGINEERING
          </span>
        </div>

        {/* Row 2 */}
        <div
          ref={row2Ref}
          className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform px-4"
        >
          <span className="font-[family-name:var(--font-serif)] italic text-[clamp(3rem,9vw,7.8rem)] leading-none text-[#A9C9D4]">
            maintainable
          </span>
          <span className="rounded-full border border-[#F4E7B2]/60 px-4 py-1 font-mono text-xs uppercase tracking-widest text-[#F4E7B2]">
            02 / RELIABLE
          </span>
          <span className="font-[family-name:var(--font-grotesk)] font-bold uppercase text-[clamp(3rem,9vw,7.5rem)] leading-none text-[#F7F4EC]">
            <LiquidText text="CONTINUOUS LEARNING" accentColor="#F4E7B2" />
          </span>
          <span className="font-[family-name:var(--font-hand)] text-[clamp(2.5rem,6vw,5rem)] text-[#F18B79]">
            fundamentals
          </span>
        </div>

        {/* Row 3 */}
        <div
          ref={row3Ref}
          className="flex items-baseline gap-6 sm:gap-10 whitespace-nowrap will-change-transform px-4"
        >
          <span className="font-[family-name:var(--font-condensed)] font-bold uppercase text-[clamp(3.2rem,10vw,8.2rem)] leading-none text-[#607B56] bg-[#F4E7B2] px-5 py-1">
            USER EXPERIENCE
          </span>
          <span className="font-mono text-xs tracking-[0.28em] text-[#B8A9D8]">
            03 / 04 · INTUITIVE
          </span>
          <span className="font-[family-name:var(--font-serif)] italic text-[clamp(3rem,9vw,7.8rem)] leading-none text-[#F18B79]">
            <LiquidText text="useful" accentColor="#F7F4EC" />
          </span>
        </div>
      </div>

      {/* Central Sculpted Typographic Statement */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 mt-20">
        <div
          ref={focalWordRef}
          className="relative rounded-[36px] border border-[#F7F4EC]/25 bg-[#F7F4EC]/[0.05] p-8 sm:p-14 text-center backdrop-blur-sm will-change-transform"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#B8A9D8]">
            ENGINEERING PRINCIPLES · 01—04
          </span>
          <p className="mt-4 font-[family-name:var(--font-serif)] italic text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.08] text-[#F7F4EC]">
            “Understand real-world problems, write{" "}
            <span className="not-italic font-[family-name:var(--font-grotesk)] font-bold text-[#F4E7B2]">
              CLEAN CODE
            </span>
            , keep learning, and build software that feels{" "}
            <span className="underline decoration-[#F18B79] decoration-wavy underline-offset-8">
              genuinely useful
            </span>
            .”
          </p>
        </div>
      </div>
    </section>
  );
}
