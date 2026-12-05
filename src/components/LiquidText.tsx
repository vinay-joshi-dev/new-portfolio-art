"use client";

import { useState } from "react";

interface LiquidTextProps {
  text: string;
  className?: string;
  accentColor?: string;
}

export function LiquidText({
  text,
  className = "",
  accentColor = "#F18B79",
}: LiquidTextProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <span
      className={`liquid-word inline-flex flex-wrap ${className}`}
      aria-label={text}
    >
      {text.split("").map((char, idx) => {
        const isSpace = char === " ";
        const distance =
          hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const isNear = distance <= 2;

        const translateY =
          distance === 0 ? -7 : distance === 1 ? -3.5 : distance === 2 ? -1 : 0;
        const scaleY =
          distance === 0 ? 1.12 : distance === 1 ? 1.05 : 1;
        const skewX =
          hoveredIdx === null
            ? 0
            : distance === 0
              ? -6
              : idx < hoveredIdx
                ? 4
                : -4;

        return (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            onPointerEnter={() => !isSpace && setHoveredIdx(idx)}
            onPointerLeave={() => setHoveredIdx(null)}
            className="liquid-char inline-block select-none"
            style={{
              transform: isNear
                ? `translateY(${translateY}px) scaleY(${scaleY}) skewX(${skewX}deg)`
                : "none",
              color: distance === 0 ? accentColor : undefined,
            }}
          >
            {isSpace ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
