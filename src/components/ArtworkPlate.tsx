"use client";

import { useId, useRef } from "react";
import gsap from "gsap";

export interface ArtworkData {
  id: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  medium: string;
  year: string;
  dimensions: string;
  panelBg: string;
  accent: string;
  notes: string;
  variant: "herbarium" | "folded" | "nocturne" | "vessel" | "diptych";
}

interface ArtworkPlateProps {
  artwork: ArtworkData;
  aspectClass?: string;
}

export function ArtworkPlate({
  artwork,
  aspectClass = "aspect-[4/5]",
}: ArtworkPlateProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `ripple-${uid}`;
  const turbId = `turb-${uid}`;
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);

  const handleEnter = () => {
    if (!dispRef.current) return;
    gsap.to(dispRef.current, {
      attr: { scale: 26 },
      duration: 0.7,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    if (!dispRef.current) return;
    gsap.to(dispRef.current, {
      attr: { scale: 0 },
      duration: 0.85,
      ease: "elastic.out(1, 0.55)",
    });
  };

  return (
    <div
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      data-cursor="distort"
      className={`relative w-full ${aspectClass} overflow-hidden ink-frame transition-transform duration-500`}
      style={{ backgroundColor: artwork.panelBg }}
    >
      <svg
        viewBox="0 0 600 720"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={`${artwork.title} — ${artwork.medium}`}
      >
        <defs>
          <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              id={turbId}
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="2"
              seed={
                (artwork.plateNumber.charCodeAt(artwork.plateNumber.length - 1) || 7) * 13
              }
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Risograph halftone pattern */}
          <pattern
            id={`dots-${uid}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="1.35" fill="#403047" fillOpacity="0.16" />
          </pattern>

          {/* Analog paper wash */}
          <pattern
            id={`lines-${uid}`}
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(28)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="14"
              stroke="#403047"
              strokeWidth="0.9"
              strokeOpacity="0.14"
            />
          </pattern>
        </defs>

        <g filter={`url(#${filterId})`}>
          {/* Tactile print background texture */}
          <rect width="600" height="720" fill={artwork.panelBg} />
          <rect width="600" height="720" fill={`url(#dots-${uid})`} />

          {artwork.variant === "herbarium" && (
            <g>
              {/* Layered paper collage arches */}
              <path
                d="M70,660 C70,380 180,220 330,220 C480,220 540,400 520,660 Z"
                fill="#F4E7B2"
                stroke="#403047"
                strokeWidth="2"
              />
              <path
                d="M110,590 C130,360 290,280 440,340 C510,368 530,520 470,620 Z"
                fill="#F18B79"
                fillOpacity="0.82"
                stroke="#403047"
                strokeWidth="1.8"
              />
              {/* Botanical silhouette */}
              <path
                d="M295,670 C292,510 278,340 318,135"
                fill="none"
                stroke="#403047"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M296,460 C205,430 142,355 182,290 C222,235 288,330 296,460 Z"
                fill="#607B56"
                fillOpacity="0.9"
                stroke="#403047"
                strokeWidth="2"
              />
              <path
                d="M302,385 C395,355 466,275 426,214 C384,162 316,265 302,385 Z"
                fill="#A9C9D4"
                fillOpacity="0.9"
                stroke="#403047"
                strokeWidth="2"
              />
              <circle
                cx="318"
                cy="135"
                r="56"
                fill="#B8A9D8"
                stroke="#403047"
                strokeWidth="2"
              />
              <circle cx="318" cy="135" r="22" fill="#F4E7B2" stroke="#403047" strokeWidth="1.6" />
              <rect
                x="44"
                y="48"
                width="140"
                height="62"
                fill="#F7F4EC"
                stroke="#403047"
                strokeWidth="1.5"
                transform="rotate(-5 114 79)"
              />
              <text
                x="62"
                y="84"
                fill="#403047"
                className="font-mono text-[14px]"
                transform="rotate(-5 114 79)"
              >
                PROJ. 01 / WEB
              </text>
            </g>
          )}

          {artwork.variant === "folded" && (
            <g>
              <rect width="600" height="720" fill={`url(#lines-${uid})`} />
              <polygon
                points="80,140 520,90 450,590 120,510"
                fill="#F7F4EC"
                stroke="#403047"
                strokeWidth="2.2"
              />
              <path
                d="M120,510 C210,320 350,240 520,90 L450,590 Z"
                fill="#A9C9D4"
                fillOpacity="0.88"
                stroke="#403047"
                strokeWidth="2"
              />
              <path
                d="M175,210 C295,190 400,285 378,415 C356,535 210,555 150,445 C98,350 105,222 175,210 Z"
                fill="#B8A9D8"
                fillOpacity="0.82"
                stroke="#403047"
                strokeWidth="2"
              />
              <circle
                cx="395"
                cy="205"
                r="72"
                fill="#F4E7B2"
                fillOpacity="0.92"
                stroke="#403047"
                strokeWidth="2"
              />
              <path
                d="M155,610 C220,530 340,460 445,350"
                fill="none"
                stroke="#403047"
                strokeWidth="2.5"
                strokeDasharray="7 6"
              />
            </g>
          )}

          {artwork.variant === "nocturne" && (
            <g>
              <circle cx="300" cy="360" r="240" fill="#403047" />
              <path
                d="M140,490 C165,300 320,210 470,295 C525,326 510,510 385,575 C270,635 125,590 140,490 Z"
                fill="#607B56"
                stroke="#F7F4EC"
                strokeWidth="2"
              />
              <path
                d="M210,205 C295,120 430,140 445,250 C460,350 315,430 230,360 C160,300 155,260 210,205 Z"
                fill="#F18B79"
                fillOpacity="0.92"
                stroke="#403047"
                strokeWidth="2"
              />
              <circle cx="330" cy="245" r="46" fill="#F4E7B2" />
              <path
                d="M120,160 Q300,420 490,190"
                fill="none"
                stroke="#F7F4EC"
                strokeWidth="2.2"
              />
              <circle cx="190" cy="540" r="18" fill="#A9C9D4" />
            </g>
          )}

          {artwork.variant === "vessel" && (
            <g>
              <path
                d="M180,150 L420,150 C460,310 510,480 410,610 L190,610 C90,480 140,310 180,150 Z"
                fill="#F7F4EC"
                stroke="#403047"
                strokeWidth="2.2"
              />
              <path
                d="M168,360 C230,320 365,410 442,350 C470,465 445,560 400,602 L200,602 C152,555 138,455 168,360 Z"
                fill="#A9C9D4"
                fillOpacity="0.88"
                stroke="#403047"
                strokeWidth="1.8"
              />
              <path
                d="M300,375 C275,260 225,180 195,88"
                fill="none"
                stroke="#403047"
                strokeWidth="2.8"
              />
              <ellipse
                cx="205"
                cy="102"
                rx="54"
                ry="32"
                transform="rotate(-24 205 102)"
                fill="#F18B79"
                stroke="#403047"
                strokeWidth="2"
              />
              <path
                d="M305,375 C355,265 415,200 440,120"
                fill="none"
                stroke="#403047"
                strokeWidth="2.4"
              />
              <ellipse
                cx="435"
                cy="128"
                rx="46"
                ry="26"
                transform="rotate(28 435 128)"
                fill="#607B56"
                stroke="#403047"
                strokeWidth="2"
              />
              <circle cx="298" cy="485" r="44" fill="#F4E7B2" stroke="#403047" strokeWidth="1.8" />
            </g>
          )}

          {artwork.variant === "diptych" && (
            <g>
              <rect x="44" y="48" width="248" height="624" fill="#607B56" stroke="#403047" strokeWidth="2" />
              <rect x="308" y="48" width="248" height="624" fill="#F7F4EC" stroke="#403047" strokeWidth="2" />
              <circle cx="300" cy="360" r="145" fill="#F18B79" fillOpacity="0.88" stroke="#403047" strokeWidth="2.2" />
              <path
                d="M110,590 C150,410 260,290 475,140"
                fill="none"
                stroke="#F4E7B2"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M110,590 C150,410 260,290 475,140"
                fill="none"
                stroke="#403047"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="445" cy="520" r="52" fill="#B8A9D8" stroke="#403047" strokeWidth="2" />
              <circle cx="155" cy="185" r="38" fill="#A9C9D4" stroke="#403047" strokeWidth="2" />
            </g>
          )}
        </g>

        {/* Corner archival registration marks */}
        <g stroke="#403047" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M18,32 L18,18 L32,18" fill="none" />
          <path d="M568,18 L582,18 L582,32" fill="none" />
          <path d="M18,688 L18,702 L32,702" fill="none" />
          <path d="M568,702 L582,702 L582,688" fill="none" />
        </g>
      </svg>

      {/* Subtle corner plate stamp */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 bg-[#F7F4EC]/90 border border-[#403047]/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#403047]">
        {artwork.plateNumber}
      </div>
    </div>
  );
}
