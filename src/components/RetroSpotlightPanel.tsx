import React, { useRef } from "react";
import type { ThemeMode } from "../data/resumeData";

interface RetroSpotlightPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  mode: ThemeMode;
  children: React.ReactNode;
  interactive?: boolean;
}

/**
 * Painel polimorfico de alto refinamento:
 * - Hybrid: Liquid Glass + Spotlight de cursor (--mouse-x/--mouse-y sem re-render) + specular top rim.
 * - Mario: Moldura 16-Bits SNES com bisel dourado e sombra solida pixelada.
 * - Zelda: Moldura Hyrule esmeralda-ouro com gemas nos cantos.
 */
export function RetroSpotlightPanel({
  mode,
  children,
  interactive = false,
  className = "",
  onPointerMove,
  ...rest
}: RetroSpotlightPanelProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && mode === "hybrid") {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  const baseThemeClass =
    mode === "mario"
      ? "surface-mario rounded-xl"
      : mode === "zelda"
      ? "surface-zelda rounded-xl"
      : "surface-hybrid rounded-2xl";

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`relative overflow-hidden ${baseThemeClass} ${
        interactive ? "card-hover-lift" : ""
      } ${className}`.trim()}
      {...rest}
    >
      {/* Spotlight radial de cursor (Modo Dark-Arcade) */}
      {mode === "hybrid" && (
        <div
          aria-hidden="true"
          className="retro-spotlight-overlay pointer-events-none absolute -inset-px rounded-[inherit]"
        />
      )}

      {/* Cantoneiras pixeladas de gema dourada (Modo Zelda) */}
      {mode === "zelda" && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 w-1.5 h-1.5 bg-amber-300/90" />
          <span aria-hidden="true" className="pointer-events-none absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-amber-300/90" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-amber-300/90" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 w-1.5 h-1.5 bg-amber-300/90" />
        </>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
