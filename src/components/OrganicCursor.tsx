"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type CursorMode =
  | "default"
  | "inspect"
  | "distort"
  | "mix"
  | "bloom"
  | "magnetic"
  | "sculpture";

const MODE_LABELS: Record<CursorMode, string> = {
  default: "",
  inspect: "INSPECT",
  distort: "EXPLORE",
  mix: "STACK",
  bloom: "SELECT",
  magnetic: "OPEN",
  sculpture: "INTERACT",
};

const MODE_COLORS: Record<CursorMode, string> = {
  default: "rgba(64, 48, 71, 0.85)",
  inspect: "rgba(241, 139, 121, 0.92)",
  distort: "rgba(169, 201, 212, 0.92)",
  mix: "rgba(244, 231, 178, 0.95)",
  bloom: "rgba(96, 123, 86, 0.92)",
  magnetic: "rgba(184, 169, 216, 0.94)",
  sculpture: "rgba(241, 139, 121, 0.85)",
};

export function OrganicCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    document.body.classList.add("has-custom-cursor");

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const xOuter = gsap.quickTo(outer, "x", { duration: 0.42, ease: "power3.out" });
    const yOuter = gsap.quickTo(outer, "y", { duration: 0.42, ease: "power3.out" });
    const xInner = gsap.quickTo(inner, "x", { duration: 0.14, ease: "power2.out" });
    const yInner = gsap.quickTo(inner, "y", { duration: 0.14, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      xOuter(e.clientX);
      yOuter(e.clientY);
      xInner(e.clientX);
      yInner(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextMode =
        (cursorZone?.getAttribute("data-cursor") as CursorMode | null) || "default";
      setMode((prev) => (prev === nextMode ? prev : nextMode));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [visible]);

  const isExpanded = mode !== "default";
  const label = MODE_LABELS[mode];
  const color = MODE_COLORS[mode];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] hidden md:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Organic morphing outer membrane */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className="flex items-center justify-center transition-all duration-300 ease-out"
          style={{
            width: isExpanded ? 74 : 30,
            height: isExpanded ? 74 : 30,
            backgroundColor: isExpanded ? color : "transparent",
            border: isExpanded
              ? "1.5px solid rgba(64, 48, 71, 0.85)"
              : "1.25px solid rgba(64, 48, 71, 0.6)",
            borderRadius:
              mode === "bloom"
                ? "62% 38% 46% 54% / 58% 42% 58% 42%"
                : mode === "distort"
                  ? "38% 62% 55% 45% / 44% 58% 42% 56%"
                  : mode === "mix"
                    ? "52% 48% 36% 64% / 60% 38% 62% 40%"
                    : "50%",
            transform: isExpanded ? "rotate(-8deg)" : "rotate(0deg)",
            boxShadow: isExpanded
              ? "2px 3px 0px rgba(64, 48, 71, 0.2)"
              : "none",
          }}
        >
          {label && (
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#403047] font-medium select-none">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Tactile ink dot */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full bg-[#403047] transition-transform duration-200 ${
            isExpanded ? "scale-0" : "scale-100"
          }`}
          style={{ width: 6, height: 6 }}
        />
      </div>
    </div>
  );
}
