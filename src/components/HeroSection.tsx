"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSculpture } from "./HeroSculpture";
import { LiquidText } from "./LiquidText";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sculptureWrapRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const doodleLeftRef = useRef<SVGSVGElement>(null);
  const doodleRightRef = useRef<SVGSVGElement>(null);
  const [atelierTime, setAtelierTime] = useState<string>("17:43 CET");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setAtelierTime(`${formatted} · PORTFOLIO LIVE`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 1.05,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (sculptureWrapRef.current) {
        gsap.to(sculptureWrapRef.current, {
          y: -90,
          scale: 0.92,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: 65,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (doodleLeftRef.current) {
        gsap.to(doodleLeftRef.current, {
          y: -70,
          rotation: -10,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.4,
          },
        });
      }

      if (doodleRightRef.current) {
        gsap.to(doodleRightRef.current, {
          y: -115,
          rotation: 12,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.3,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden cotton-paper-bg border-b border-[#403047]/15 flex flex-col justify-between px-5 sm:px-8 lg:px-14 pt-6 pb-8"
    >
      {/* Large organic background wash composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="h-full w-full opacity-65"
        >
          <path
            d="M-80,140 C220,20 440,260 680,150 C920,40 1180,210 1510,80 L1510,0 L-80,0 Z"
            fill="#F4E7B2"
            opacity="0.45"
          />
          <path
            d="M980,940 C1020,660 1220,510 1490,560 L1490,940 Z"
            fill="#A9C9D4"
            opacity="0.36"
          />
          <path
            d="M-60,640 C160,570 280,740 430,890 L-60,910 Z"
            fill="#B8A9D8"
            opacity="0.28"
          />
        </svg>
      </div>

      {/* Minimal Exhibition Navigation */}
      <header className="relative z-30 flex flex-wrap items-start justify-between gap-4">
        <Magnetic strength={0.2}>
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Vinay Joshi Home"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              className="transition-transform duration-500 group-hover:rotate-45"
            >
              <path
                d="M18 3C25.5 3.5 32.5 9.5 32.5 17.5C32.5 26 26.5 33 17.5 32.5C9.5 32 3.5 25.5 4 17.5C4.5 9.5 11 2.5 18 3Z"
                fill="#F18B79"
                fillOpacity="0.45"
                stroke="#403047"
                strokeWidth="1.4"
              />
              <path
                d="M11 19C14.5 11.5 22 10.5 25 18.5C20.5 24 14 24.5 11 19Z"
                fill="#F4E7B2"
                stroke="#403047"
                strokeWidth="1.2"
              />
              <circle cx="18.5" cy="17.5" r="2" fill="#403047" />
            </svg>
            <div className="leading-none">
              <span className="font-[family-name:var(--font-serif)] italic text-2xl tracking-tight text-[#403047]">
                Vinay Joshi
              </span>
              <span className="block font-mono text-[9px] tracking-[0.26em] uppercase text-[#403047]/70 mt-0.5">
                Software Engineer
              </span>
            </div>
          </a>
        </Magnetic>

        {/* Floating Atelier Coordinates & Time */}
        <div className="hero-stagger hidden lg:flex items-center gap-4 border border-[#403047]/20 bg-[#F7F4EC]/80 backdrop-blur-sm px-4 py-1.5 rounded-full">
          <span className="inline-block h-2 w-2 rounded-full bg-[#607B56] animate-pulse" />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#403047]">
            SOFTWARE ENGINEERING · FULL STACK &amp; AI
          </span>
          <span className="text-[#403047]/30">|</span>
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#403047]/80">
            {atelierTime}
          </span>
        </div>

        {/* Experimental Navigation Links */}
        <nav aria-label="Primary portfolio sections" className="hero-stagger">
          <ul className="flex items-center gap-4 sm:gap-6 font-mono text-[11px] tracking-[0.16em] uppercase">
            <li>
              <Magnetic strength={0.22}>
                <a
                  href="#gallery"
                  className="group relative inline-flex items-baseline gap-1 py-1 text-[#403047] hover:text-[#607B56] transition-colors"
                >
                  <span className="text-[9px] text-[#F18B79]">01</span>
                  <span className="font-[family-name:var(--font-serif)] italic text-base lowercase tracking-normal">
                    Projects
                  </span>
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic strength={0.22}>
                <a
                  href="#laboratory"
                  className="group relative inline-flex items-baseline gap-1 py-1 text-[#403047] hover:text-[#F18B79] transition-colors"
                >
                  <span className="text-[9px] text-[#607B56]">02</span>
                  <span>Skills</span>
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic strength={0.22}>
                <a
                  href="#syntax"
                  className="group relative inline-flex items-baseline gap-1 py-1 text-[#403047] hover:text-[#B8A9D8] transition-colors"
                >
                  <span className="text-[9px] text-[#403047]/60">03</span>
                  <span className="font-[family-name:var(--font-condensed)] text-sm font-semibold tracking-[0.12em]">
                    MINDSET
                  </span>
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic strength={0.22}>
                <a
                  href="#garden"
                  className="group relative inline-flex items-baseline gap-1 py-1 text-[#403047] hover:text-[#607B56] transition-colors"
                >
                  <span className="text-[9px] text-[#A9C9D4]">04</span>
                  <span>Journey</span>
                </a>
              </Magnetic>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main Art Installation Stage */}
      <div className="relative z-20 my-auto py-8 lg:py-4 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        {/* Left Floating Annotation & Hand-drawn Botanical Sprig */}
        <div className="hidden lg:flex lg:col-span-2 flex-col justify-between h-full py-10">
          <div className="hero-stagger space-y-2">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/70">
              FULL STACK DEVELOPMENT
            </p>
            <p className="font-[family-name:var(--font-hand)] text-xl leading-snug text-[#607B56] -rotate-2">
              software engineering
              <br />
              &amp; AI applications
            </p>
          </div>

          <svg
            ref={doodleLeftRef}
            viewBox="0 0 140 220"
            className="w-28 h-44 text-[#403047]/80 overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M68,210 C64,155 48,110 72,58 C84,32 104,18 116,12"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M64,148 C34,136 22,110 38,94 C54,84 68,112 64,148 Z"
              fill="#607B56"
              fillOpacity="0.28"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M68,105 C96,94 114,68 98,52 C80,46 66,76 68,105 Z"
              fill="#F4E7B2"
              fillOpacity="0.65"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="116" cy="12" r="4" fill="#F18B79" stroke="currentColor" />
          </svg>
        </div>

        {/* Center Composition: Sculpture + Expressive Split Headline */}
        <div className="lg:col-span-8 relative flex flex-col items-center justify-center min-h-[58vh] sm:min-h-[64vh]">
          {/* Curved SVG Path Annotation orbiting behind sculpture */}
          <svg
            viewBox="0 0 500 500"
            className="pointer-events-none absolute w-[320px] sm:w-[460px] lg:w-[540px] h-[320px] sm:h-[460px] lg:h-[540px] opacity-65 animate-[spin_46s_linear_infinite]"
            aria-hidden="true"
          >
            <defs>
              <path
                id="heroOrbitPath"
                d="M 250, 250 m -208, 0 a 208,208 0 1,1 416,0 a 208,208 0 1,1 -416,0"
              />
            </defs>
            <text
              fill="#403047"
              fontSize="10.5"
              letterSpacing="4.5"
              className="font-mono uppercase"
            >
              <textPath href="#heroOrbitPath">
                VINAY JOSHI · SOFTWARE ENGINEER · FULL STACK DEVELOPMENT · AI &amp; APPLICATIONS ·
              </textPath>
            </text>
          </svg>

          {/* 3D Organic Sculpture Stage */}
          <div
            ref={sculptureWrapRef}
            className="relative z-10 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[490px] lg:h-[490px]"
          >
            <HeroSculpture />
          </div>

          {/* Main Headline: Each word visually distinct, layered across the installation */}
          <div
            ref={headlineRef}
            className="pointer-events-none relative z-20 -mt-16 sm:-mt-28 lg:-mt-32 w-full flex flex-col items-center text-center select-none"
          >
            <h1 className="flex flex-col items-center w-full">
              {/* Word 1: ENGINEERING — Playful oversized grotesk */}
              <span className="hero-stagger pointer-events-auto self-start sm:ml-6 lg:ml-10 font-[family-name:var(--font-grotesk)] font-bold uppercase tracking-[-0.045em] text-[clamp(3.2rem,9.5vw,7.4rem)] leading-[0.86] text-[#403047]">
                <LiquidText text="ENGINEERING" accentColor="#F18B79" />
              </span>

              {/* Word 2: IDEAS INTO — Expressive italic serif with butter paper swatch */}
              <span className="hero-stagger pointer-events-auto relative my-1 sm:-my-2 -rotate-2 inline-block px-5 py-1">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1 inset-y-2 -z-10 bg-[#F4E7B2]/85 rounded-[44%_56%_48%_52%/55%_45%_55%_45%] border border-[#403047]/25"
                />
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[clamp(3.5rem,10.5vw,8.2rem)] leading-[0.84] text-[#403047]">
                  <LiquidText text="ideas into" accentColor="#607B56" />
                </span>
              </span>

              {/* Word 3: REALITY. — Tall condensed editorial with soft coral stamp */}
              <span className="hero-stagger pointer-events-auto self-end sm:mr-6 lg:mr-12 flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#F18B79] text-[#F7F4EC] font-mono text-[10px] tracking-widest border border-[#403047] -rotate-12">
                  DEV
                </span>
                <span className="font-[family-name:var(--font-condensed)] font-bold uppercase tracking-[0.04em] text-[clamp(3.8rem,11vw,8.8rem)] leading-[0.82] text-[#403047]">
                  <LiquidText text="REALITY." accentColor="#B8A9D8" />
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* Right Floating Hand-drawn Notes & Specimen Stamp */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-end justify-between h-full py-10 text-right">
          <div className="hero-stagger space-y-2 max-w-[170px]">
            <span className="inline-block border border-[#403047]/40 px-2 py-0.5 font-mono text-[9px] tracking-[0.2em] uppercase bg-[#B8A9D8]/35">
              AI &amp; APPLICATIONS
            </span>
            <p className="font-mono text-[10px] leading-relaxed text-[#403047]/80">
              Move pointer to interact with the living canvas.
            </p>
          </div>

          <svg
            ref={doodleRightRef}
            viewBox="0 0 150 180"
            className="w-28 h-36 text-[#403047] overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M35,140 C65,120 95,88 106,36"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
            <path
              d="M92,48 L107,33 L114,52"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M28,82 C16,58 34,30 62,36 C82,40 84,74 64,90 C46,104 34,94 28,82 Z"
              fill="#A9C9D4"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <text
              x="16"
              y="165"
              fill="#403047"
              className="font-[family-name:var(--font-hand)] text-[19px]"
            >
              scalable systems
            </text>
          </svg>
        </div>
      </div>

      {/* Hero Footer Bar */}
      <div className="relative z-30 flex flex-wrap items-end justify-between gap-4 pt-4 border-t border-[#403047]/15">
        <p className="hero-stagger max-w-sm text-xs sm:text-sm leading-relaxed text-[#403047]/85">
          I&apos;m Vinay Joshi, a{" "}
          <span className="font-[family-name:var(--font-serif)] italic text-base">
            Software Engineer
          </span>{" "}
          focused on building modern web applications, intelligent systems, and
          meaningful digital experiences.
        </p>

        <div className="hero-stagger flex items-center gap-4">
          <a
            href="#contact"
            className="font-[family-name:var(--font-hand)] text-lg text-[#403047]/80 hover:text-[#F18B79] transition-colors hidden sm:inline"
          >
            let&apos;s connect →
          </a>
          <Magnetic strength={0.3}>
            <a
              href="#gallery"
              className="inline-flex items-center gap-3 rounded-full border border-[#403047] bg-[#F4E7B2] px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#403047] transition-colors hover:bg-[#F18B79] hover:text-[#F7F4EC]"
            >
              <span>Explore My Work</span>
              <span aria-hidden="true">→</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
