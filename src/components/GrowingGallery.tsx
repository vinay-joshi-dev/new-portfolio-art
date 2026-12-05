"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArtworkPlate, type ArtworkData } from "./ArtworkPlate";
import { LiquidText } from "./LiquidText";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const ARTWORKS: ArtworkData[] = [
  {
    id: "duochat",
    plateNumber: "№ 01",
    title: "DuoChat",
    subtitle: "Frontend Engineering",
    medium: "Next.js · React.js · TypeScript · Tailwind CSS",
    year: "PROJECT 01",
    dimensions: "FRONTEND ENGINEERING",
    panelBg: "#F7F4EC",
    accent: "#F18B79",
    notes:
      "Contributed to the development of a WhatsApp automation platform's marketing website, focusing on frontend engineering, responsive interfaces, SEO, website performance, and user experience.",
    variant: "herbarium",
  },
  {
    id: "ai-customer-support",
    plateNumber: "№ 02",
    title: "AI Customer Support System",
    subtitle: "Full Stack Development / AI",
    medium:
      "Next.js · TypeScript · Node.js · Express.js · MongoDB · Mongoose · Gemini · Groq · LangChain.js · Socket.io",
    year: "PROJECT 02",
    dimensions: "FULL STACK / AI",
    panelBg: "#F4E7B2",
    accent: "#A9C9D4",
    notes:
      "Developing an AI-powered customer support application with ticket management, customer conversation handling, backend APIs, database integration, and intelligent AI assistance.",
    variant: "folded",
  },
  {
    id: "ai-automation-experiments",
    plateNumber: "№ 03",
    title: "AI & Automation Experiments",
    subtitle: "Software Engineering / AI",
    medium: "JavaScript · TypeScript · Node.js · AI integrations",
    year: "PROJECT 03",
    dimensions: "SOFTWARE ENGINEERING / AI",
    panelBg: "#A9C9D4",
    accent: "#607B56",
    notes:
      "Exploring practical software solutions using generative AI, intelligent workflows, API integrations, and automation to solve real-world problems.",
    variant: "nocturne",
  },
  {
    id: "certifications",
    plateNumber: "№ 04",
    title: "Cloud & AI Certifications",
    subtitle: "Verified Foundations & Programs",
    medium:
      "AWS Cloud Practitioner · Microsoft Azure Fundamentals (AZ-900) · Google Cloud Generative AI · Oracle Prompt Engineering · McKinsey Forward Program",
    year: "CERTIFICATIONS",
    dimensions: "CLOUD & AI",
    panelBg: "#B8A9D8",
    accent: "#F4E7B2",
    notes:
      "Completed foundational certifications across AWS, Microsoft Azure (AZ-900), Google Cloud Generative AI, Oracle Prompt Engineering, and the McKinsey Forward Program.",
    variant: "vessel",
  },
  {
    id: "fullstack-architecture",
    plateNumber: "№ 05",
    title: "Full Stack & AI Architecture",
    subtitle: "Systems, APIs & Interactive Web Apps",
    medium: "React.js · Next.js · Node.js · Express.js · MongoDB · LangChain.js",
    year: "CORE PRACTICE",
    dimensions: "SYSTEMS & WEB",
    panelBg: "#F4E7B2",
    accent: "#607B56",
    notes:
      "Building scalable digital products across modern frontend frameworks, REST APIs, real-time Socket.io workflows, and LLM-powered integrations.",
    variant: "diptych",
  },
];

export function GrowingGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkData | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gallery-parallax").forEach((el) => {
        const speed = Number(el.dataset.speed || "0");
        gsap.to(el, {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });

      gsap.from(".gallery-card-reveal", {
        y: 42,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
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

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative w-full overflow-hidden bg-[#F4E7B2]/35 py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-14 border-b border-[#403047]/15"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-7xl mb-16 sm:mb-24">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#403047]/20 pb-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#607B56] block mb-3">
              SECTION 02 · SELECTED PROJECTS
            </span>
            <h2 className="font-[family-name:var(--font-grotesk)] font-bold tracking-[-0.04em] text-[clamp(2.5rem,6.5vw,5.4rem)] leading-[0.9] text-[#403047]">
              SELECTED{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F18B79]">
                <LiquidText text="Projects" accentColor="#403047" />
              </span>{" "}
              ARCHIVE
            </h2>
          </div>

          <div className="max-w-sm space-y-2">
            <p className="text-sm text-[#403047]/80 leading-relaxed">
              Practical software engineering work spanning frontend interfaces,
              full stack customer support systems, and generative AI experiments.
              Select any card to inspect its stack.
            </p>
            <p className="font-[family-name:var(--font-hand)] text-lg text-[#403047]/70">
              * click any project plate for details
            </p>
          </div>
        </div>
      </div>

      {/* Asymmetrical Multi-Scale Gallery Composition */}
      <div className="mx-auto max-w-7xl space-y-20 lg:space-y-28">
        {/* Row 1: Oversized Plate 01 + Floating Rotated Plate 02 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Oversized Lead Artwork */}
          <article className="gallery-card-reveal lg:col-span-7">
            <button
              type="button"
              onClick={() => setSelectedArtwork(ARTWORKS[0])}
              data-cursor="inspect"
              className="group w-full text-left focus:outline-none"
            >
              <div className="relative">
                <ArtworkPlate artwork={ARTWORKS[0]} aspectClass="aspect-[5/6]" />
                {/* Overlapping Hand-drawn Leaf Annotation */}
                <svg
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute -bottom-8 -right-6 w-24 h-24 hidden sm:block transition-transform duration-500 group-hover:rotate-12"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="46"
                    fill="#F4E7B2"
                    stroke="#403047"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="60"
                    y="64"
                    textAnchor="middle"
                    fill="#403047"
                    className="font-mono text-[10px] tracking-widest uppercase"
                  >
                    INSPECT
                  </text>
                </svg>
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] italic text-3xl sm:text-4xl text-[#403047] group-hover:text-[#F18B79] transition-colors">
                    {ARTWORKS[0].title}
                  </h3>
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#403047]/65 mt-1">
                    {ARTWORKS[0].medium}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#403047]/70">
                  {ARTWORKS[0].dimensions}
                </span>
              </div>
            </button>
          </article>

          {/* Small Floating Rotated Artwork */}
          <article
            className="gallery-card-reveal gallery-parallax lg:col-span-4 lg:col-start-9"
            data-speed="-45"
          >
            <button
              type="button"
              onClick={() => setSelectedArtwork(ARTWORKS[1])}
              data-cursor="inspect"
              className="group w-full text-left focus:outline-none"
            >
              <div className="bg-[#A9C9D4]/40 p-4 sm:p-6 border border-[#403047]/25 rotate-2 transition-transform duration-500 group-hover:rotate-0">
                <ArtworkPlate artwork={ARTWORKS[1]} aspectClass="aspect-[4/5]" />
              </div>
              <div className="mt-4 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-grotesk)] font-semibold text-xl sm:text-2xl text-[#403047]">
                    {ARTWORKS[1].title}
                  </h3>
                  <span className="font-[family-name:var(--font-hand)] text-lg text-[#607B56]">
                    project 02
                  </span>
                </div>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#403047]/65">
                  {ARTWORKS[1].subtitle}
                </p>
              </div>
            </button>
          </article>
        </div>

        {/* Row 2: Colored Editorial Band + 2 Offset Plates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Plate 03 on Deep Botanical / Powder Backdrop */}
          <article
            className="gallery-card-reveal gallery-parallax lg:col-span-5"
            data-speed="-30"
          >
            <button
              type="button"
              onClick={() => setSelectedArtwork(ARTWORKS[2])}
              data-cursor="inspect"
              className="group w-full text-left focus:outline-none"
            >
              <div className="bg-[#607B56]/20 p-5 sm:p-7 -rotate-2 transition-transform duration-500 group-hover:rotate-0 border border-[#403047]/20">
                <ArtworkPlate artwork={ARTWORKS[2]} aspectClass="aspect-[4/5]" />
              </div>
              <div className="mt-4">
                <h3 className="font-[family-name:var(--font-condensed)] font-bold uppercase tracking-wide text-3xl text-[#403047]">
                  {ARTWORKS[2].title}
                </h3>
                <p className="text-sm text-[#403047]/75 mt-1">
                  {ARTWORKS[2].notes}
                </p>
              </div>
            </button>
          </article>

          {/* Editorial Interruption Card + Plate 04 */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-12">
            <div className="bg-[#B8A9D8]/35 border border-[#403047]/30 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/70">
                  ENGINEERING PRINCIPLE
                </span>
                <p className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#403047] mt-2">
                  “Understand the problem. Engineer the solution. Make it better.”
                </p>
              </div>
              <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0" fill="none" aria-hidden="true">
                <path
                  d="M40,8 C58,12 72,28 68,48 C64,66 44,74 26,68 C10,62 8,40 16,24 C22,12 30,6 40,8 Z"
                  fill="#F18B79"
                  fillOpacity="0.65"
                  stroke="#403047"
                  strokeWidth="1.4"
                />
                <circle cx="40" cy="40" r="8" fill="#F7F4EC" stroke="#403047" strokeWidth="1.4" />
              </svg>
            </div>

            <article
              className="gallery-card-reveal gallery-parallax max-w-md ml-auto"
              data-speed="35"
            >
              <button
                type="button"
                onClick={() => setSelectedArtwork(ARTWORKS[3])}
                data-cursor="inspect"
                className="group w-full text-left focus:outline-none"
              >
                <ArtworkPlate artwork={ARTWORKS[3]} aspectClass="aspect-square" />
                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#403047]">
                    {ARTWORKS[3].title}
                  </h3>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[#403047]/70">
                    {ARTWORKS[3].year}
                  </span>
                </div>
              </button>
            </article>
          </div>
        </div>

        {/* Row 3: Wide Diptych Plate 05 */}
        <article className="gallery-card-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F7F4EC] border border-[#403047]/25 p-5 sm:p-8 lg:p-10">
          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setSelectedArtwork(ARTWORKS[4])}
              data-cursor="inspect"
              className="group w-full text-left focus:outline-none"
            >
              <ArtworkPlate artwork={ARTWORKS[4]} aspectClass="aspect-[16/10]" />
            </button>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <span className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase bg-[#607B56] text-[#F7F4EC] px-3 py-1">
              FULL STACK PRACTICE
            </span>
            <h3 className="font-[family-name:var(--font-grotesk)] font-bold text-3xl sm:text-4xl tracking-tight text-[#403047]">
              {ARTWORKS[4].title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#403047]/80">
              {ARTWORKS[4].notes}
            </p>
            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={() => setSelectedArtwork(ARTWORKS[4])}
                className="inline-flex items-center gap-3 border border-[#403047] bg-[#F4E7B2] px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#403047] hover:bg-[#403047] hover:text-[#F7F4EC] transition-colors"
              >
                <span>Inspect Tech Stack</span>
                <span aria-hidden="true">↗</span>
              </button>
            </Magnetic>
          </div>
        </article>
      </div>

      {/* Curatorial Lightbox Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#403047]/60 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setSelectedArtwork(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="artwork-modal-title"
          >
            <motion.div
              initial={{ y: 32, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#F7F4EC] border-2 border-[#403047] p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 shadow-[10px_12px_0px_#403047]"
            >
              <div className="md:col-span-6">
                <ArtworkPlate
                  artwork={selectedArtwork}
                  aspectClass="aspect-[4/5]"
                />
              </div>

              <div className="md:col-span-6 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#403047]/20 pb-3">
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#F18B79]">
                      PROJECT DOSSIER · {selectedArtwork.plateNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedArtwork(null)}
                      className="font-mono text-xs uppercase tracking-widest border border-[#403047] px-3 py-1 hover:bg-[#403047] hover:text-[#F7F4EC] transition-colors"
                    >
                      Close ×
                    </button>
                  </div>

                  <h3
                    id="artwork-modal-title"
                    className="font-[family-name:var(--font-serif)] italic text-4xl sm:text-5xl text-[#403047] leading-none"
                  >
                    {selectedArtwork.title}
                  </h3>

                  <p className="font-[family-name:var(--font-hand)] text-2xl text-[#607B56]">
                    {selectedArtwork.subtitle}
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed text-[#403047]/85">
                    {selectedArtwork.notes}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-4 border-t border-[#403047]/20 pt-4 font-mono text-[11px]">
                  <div>
                    <dt className="text-[#403047]/55 uppercase">Tech Stack</dt>
                    <dd className="text-[#403047] mt-0.5">{selectedArtwork.medium}</dd>
                  </div>
                  <div>
                    <dt className="text-[#403047]/55 uppercase">Focus Area</dt>
                    <dd className="text-[#403047] mt-0.5">{selectedArtwork.dimensions}</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
