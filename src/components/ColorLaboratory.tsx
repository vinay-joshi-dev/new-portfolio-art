"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Magnetic } from "./Magnetic";

interface PigmentSpecimen {
  id: string;
  name: string;
  code: string;
  hex: string;
  secondaryHex: string;
  formula: string;
  poeticNote: string;
  path: string;
  scale: number;
  rotation: number;
}

const PIGMENTS: PigmentSpecimen[] = [
  {
    id: "frontend",
    name: "Frontend Engineering",
    code: "01 / UI & WEB",
    hex: "#F4E7B2",
    secondaryHex: "#F18B79",
    formula: "React.js · Next.js · TypeScript · JavaScript · Tailwind CSS · HTML5 · CSS3",
    poeticNote: "Responsive interfaces & accessible web experiences.",
    path: "M210,55 C295,48 368,118 352,202 C336,288 268,354 185,342 C102,330 48,256 62,172 C76,92 132,62 210,55 Z",
    scale: 1,
    rotation: 0,
  },
  {
    id: "backend",
    name: "Backend Engineering",
    code: "02 / APIS & DATA",
    hex: "#F18B79",
    secondaryHex: "#B8A9D8",
    formula: "Node.js · Express.js · REST APIs · MongoDB · Mongoose · Socket.io",
    poeticNote: "Reliable server logic, schemas, and real-time events.",
    path: "M202,42 C264,74 358,82 356,170 C354,248 308,348 214,344 C118,340 46,274 58,186 C70,104 140,12 202,42 Z",
    scale: 1.07,
    rotation: 18,
  },
  {
    id: "ai",
    name: "AI & Intelligent Apps",
    code: "03 / GENERATIVE AI",
    hex: "#607B56",
    secondaryHex: "#F4E7B2",
    formula: "Generative AI · Google Gemini · Groq · LangChain.js · LLM Applications",
    poeticNote: "Practical LLM integrations and intelligent workflows.",
    path: "M196,64 C284,32 344,104 338,194 C332,276 286,352 196,336 C112,320 58,258 68,168 C78,86 122,92 196,64 Z",
    scale: 0.96,
    rotation: -14,
  },
  {
    id: "tools",
    name: "Developer Tools",
    code: "04 / WORKFLOW",
    hex: "#B8A9D8",
    secondaryHex: "#A9C9D4",
    formula: "Git · GitHub · VS Code · Vercel · Render",
    poeticNote: "Version control, deployment pipelines, and daily tooling.",
    path: "M220,48 C306,66 356,142 332,226 C308,308 232,360 156,332 C84,306 44,224 68,144 C90,72 146,32 220,48 Z",
    scale: 1.04,
    rotation: 26,
  },
  {
    id: "certifications",
    name: "Certifications",
    code: "05 / CREDENTIALS",
    hex: "#A9C9D4",
    secondaryHex: "#607B56",
    formula: "AWS Cloud Practitioner · AZ-900 · Google Cloud GenAI · Oracle Prompt Eng. · McKinsey Forward",
    poeticNote: "Verified cloud, generative AI, and leadership credentials.",
    path: "M198,52 C278,56 364,122 346,208 C328,292 252,346 176,334 C94,322 50,240 66,154 C82,74 128,48 198,52 Z",
    scale: 1.02,
    rotation: -22,
  },
];

export function ColorLaboratory() {
  const [primaryIdx, setPrimaryIdx] = useState(1);
  const [secondaryIdx, setSecondaryIdx] = useState(3);
  const [viscosity, setViscosity] = useState(64);
  const [orbitalTilt, setOrbitalTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const blobPrimaryRef = useRef<SVGPathElement>(null);
  const blobSecondaryRef = useRef<SVGPathElement>(null);

  const primary = PIGMENTS[primaryIdx];
  const secondary = PIGMENTS[secondaryIdx];

  useEffect(() => {
    if (!blobPrimaryRef.current || !blobSecondaryRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dur = prefersReduced ? 0.01 : 0.8;

    gsap.to(blobPrimaryRef.current, {
      attr: { d: primary.path },
      scale: primary.scale * (0.88 + viscosity * 0.0024),
      rotation: primary.rotation,
      transformOrigin: "center center",
      duration: dur,
      ease: "elastic.out(1, 0.55)",
    });

    gsap.to(blobSecondaryRef.current, {
      attr: { d: secondary.path },
      scale: secondary.scale * (0.85 + (100 - viscosity) * 0.0022),
      rotation: secondary.rotation * -1,
      transformOrigin: "center center",
      duration: dur * 1.1,
      ease: "power3.out",
    });
  }, [primary, secondary, viscosity]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setOrbitalTilt({ x: nx * 18, y: ny * 18 });
  };

  const handleMutate = () => {
    setPrimaryIdx((prev) => (prev + 1) % PIGMENTS.length);
    setSecondaryIdx((prev) => (prev + 2) % PIGMENTS.length);
    setViscosity((prev) => (prev >= 85 ? 35 : prev + 16));
  };

  return (
    <section
      id="laboratory"
      className="relative w-full overflow-hidden py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-14 border-b border-[#403047]/15 transition-colors duration-700"
      style={{
        backgroundColor: `${primary.hex}38`,
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#403047]/20 pb-8">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#403047]/70 block mb-3">
              SECTION 03 · TECHNICAL EXPERTISE
            </span>
            <h2 className="font-[family-name:var(--font-serif)] italic text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.88] text-[#403047]">
              Technical{" "}
              <span className="not-italic font-[family-name:var(--font-grotesk)] font-bold uppercase tracking-tight">
                Expertise
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#403047]/80 leading-relaxed">
            Select a primary discipline and a complementary layer to inspect my
            engineering stack across frontend, backend, AI applications, and
            developer tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Specimen Stage */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setOrbitalTilt({ x: 0, y: 0 })}
            data-cursor="mix"
            className="lg:col-span-7 relative min-h-[400px] sm:min-h-[500px] bg-[#F7F4EC] ink-frame p-6 sm:p-10 flex flex-col justify-between overflow-hidden"
          >
            {/* Top Specimen Readout */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#403047]/75">
              <span>
                DISCIPLINE № {primaryIdx + 1}.{secondaryIdx + 1}
              </span>
              <span>SCALE · {viscosity}%</span>
            </div>

            {/* Dual Morphing Pigment Bodies */}
            <div className="relative my-auto flex items-center justify-center py-6">
              <svg
                viewBox="0 0 420 400"
                className="w-full max-w-[380px] overflow-visible"
                role="img"
                aria-label={`Interactive stack view of ${primary.name} and ${secondary.name}`}
              >
                {/* Background dotted axis */}
                <line
                  x1="20"
                  y1="200"
                  x2="400"
                  y2="200"
                  stroke="#403047"
                  strokeOpacity="0.18"
                  strokeDasharray="4 4"
                />
                <line
                  x1="210"
                  y1="20"
                  x2="210"
                  y2="380"
                  stroke="#403047"
                  strokeOpacity="0.18"
                  strokeDasharray="4 4"
                />

                {/* Secondary pigment layer */}
                <g
                  style={{
                    transform: `translate(${-orbitalTilt.x * 0.7}px, ${-orbitalTilt.y * 0.7}px)`,
                    transition: "transform 0.35s ease-out",
                  }}
                >
                  <path
                    ref={blobSecondaryRef}
                    d={PIGMENTS[3].path}
                    fill={secondary.hex}
                    fillOpacity="0.72"
                    stroke="#403047"
                    strokeWidth="1.6"
                    style={{
                      mixBlendMode: "multiply",
                      transition: "fill 0.6s ease",
                    }}
                  />
                </g>

                {/* Primary pigment layer */}
                <g
                  style={{
                    transform: `translate(${orbitalTilt.x}px, ${orbitalTilt.y}px)`,
                    transition: "transform 0.25s ease-out",
                  }}
                >
                  <path
                    ref={blobPrimaryRef}
                    d={PIGMENTS[1].path}
                    fill={primary.hex}
                    fillOpacity="0.86"
                    stroke="#403047"
                    strokeWidth="2"
                    style={{
                      mixBlendMode: "multiply",
                      transition: "fill 0.6s ease",
                    }}
                  />
                </g>

                {/* Botanical cross-hair */}
                <circle
                  cx={210 + orbitalTilt.x * 0.4}
                  cy={200 + orbitalTilt.y * 0.4}
                  r="9"
                  fill="#F7F4EC"
                  stroke="#403047"
                  strokeWidth="1.6"
                />
              </svg>
            </div>

            {/* Bottom Formula Caption */}
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#403047]/15 pt-4">
              <div>
                <p className="font-[family-name:var(--font-serif)] italic text-2xl text-[#403047]">
                  {primary.name} × {secondary.name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#403047]/70 mt-0.5">
                  {primary.formula}
                </p>
              </div>
              <span className="font-[family-name:var(--font-hand)] text-xl text-[#607B56]">
                {primary.poeticNote}
              </span>
            </div>
          </div>

          {/* Interactive Pigment Controls */}
          <div className="lg:col-span-5 space-y-8">
            {/* Primary Specimen Swatches */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/70">
                  01 / PRIMARY DISCIPLINE
                </span>
                <span className="font-mono text-[10px] text-[#403047]/60">
                  {primary.code}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                {PIGMENTS.map((pigment, idx) => {
                  const active = idx === primaryIdx;
                  return (
                    <button
                      key={pigment.id}
                      type="button"
                      onClick={() => setPrimaryIdx(idx)}
                      data-cursor="mix"
                      aria-label={`Select primary discipline ${pigment.name}`}
                      aria-pressed={active}
                      className={`group relative aspect-square border border-[#403047] transition-all duration-300 ${
                        active
                          ? "scale-105 shadow-[3px_3px_0px_#403047] -rotate-3"
                          : "hover:-translate-y-1 opacity-85 hover:opacity-100"
                      }`}
                      style={{
                        backgroundColor: pigment.hex,
                        borderRadius: active
                          ? "46% 54% 58% 42% / 44% 56% 44% 56%"
                          : "12px",
                      }}
                    >
                      <span className="sr-only">{pigment.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Secondary Overlay Swatches */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#403047]/70">
                  02 / COMPLEMENTARY LAYER
                </span>
                <span className="font-mono text-[10px] text-[#403047]/60">
                  {secondary.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PIGMENTS.map((pigment, idx) => {
                  const active = idx === secondaryIdx;
                  return (
                    <button
                      key={`sec-${pigment.id}`}
                      type="button"
                      onClick={() => setSecondaryIdx(idx)}
                      data-cursor="mix"
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-full border border-[#403047] px-3.5 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all ${
                        active
                          ? "bg-[#403047] text-[#F7F4EC]"
                          : "bg-[#F7F4EC] text-[#403047] hover:bg-[#F4E7B2]"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[#403047]/50"
                        style={{ backgroundColor: pigment.hex }}
                      />
                      <span>{pigment.name.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Viscosity Range Control */}
            <div className="space-y-3 bg-[#F7F4EC]/85 border border-[#403047]/25 p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
                <label htmlFor="viscosity-slider">03 / LAYER EXPANSION</label>
                <span>{viscosity}%</span>
              </div>
              <input
                id="viscosity-slider"
                type="range"
                min={20}
                max={100}
                value={viscosity}
                onChange={(e) => setViscosity(Number(e.target.value))}
                className="w-full accent-[#403047] cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-4 pt-1">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={handleMutate}
                  className="inline-flex items-center gap-3 rounded-full border border-[#403047] bg-[#403047] text-[#F7F4EC] px-6 py-3 font-mono text-[11px] tracking-[0.18em] uppercase hover:bg-[#F18B79] hover:text-[#403047] transition-colors"
                >
                  <span>Cycle Stack</span>
                  <span aria-hidden="true">✦</span>
                </button>
              </Magnetic>
              <span className="font-[family-name:var(--font-hand)] text-xl text-[#403047]/75">
                combine two domains
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
