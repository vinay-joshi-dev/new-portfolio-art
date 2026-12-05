"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  cursorMode?: string;
}

export function Magnetic({
  children,
  strength = 0.28,
  className = "",
  cursorMode = "magnetic",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !isFine) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "elastic.out(1, 0.45)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "elastic.out(1, 0.45)" });
    const rTo = gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      rTo((dx / Math.max(rect.width, 1)) * 4);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      rTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      data-cursor={cursorMode}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
