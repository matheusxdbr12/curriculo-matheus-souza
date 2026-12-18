import type { ThemeMode } from "../data/resumeData";

interface RetroAtmosphereBackdropProps {
  mode: ThemeMode;
  paused: boolean;
}

const STARS = [
  { left: "7%", top: "13%", delay: "0s", size: 3 },
  { left: "19%", top: "8%", delay: "0.7s", size: 2 },
  { left: "34%", top: "17%", delay: "1.4s", size: 3 },
  { left: "51%", top: "10%", delay: "0.4s", size: 2 },
  { left: "68%", top: "15%", delay: "1.1s", size: 3 },
  { left: "84%", top: "11%", delay: "1.8s", size: 2 },
  { left: "93%", top: "22%", delay: "0.9s", size: 3 },
  { left: "12%", top: "42%", delay: "1.2s", size: 2 },
  { left: "88%", top: "46%", delay: "1.6s", size: 3 },
];

const FIREFLIES = [
  { left: "10%", top: "26%", delay: "0s" },
  { left: "26%", top: "58%", delay: "1.3s" },
  { left: "44%", top: "28%", delay: "2.2s" },
  { left: "63%", top: "52%", delay: "0.7s" },
  { left: "79%", top: "24%", delay: "1.8s" },
  { left: "91%", top: "64%", delay: "2.7s" },
];

/**
 * Panorama 16-Bits vivo em camadas para cada tema (100% GPU-compositor,
 * pointer-events-none, baixa interferencia de leitura, pausa WCAG 2.2.2).
 */
export function RetroAtmosphereBackdrop({
  mode,
  paused,
}: RetroAtmosphereBackdropProps) {
  const animState = paused ? "paused" : "running";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden no-print"
    >
      {/* Estrelas / Particulas pixeladas */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-[1px] animate-pixel-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationPlayState: animState,
            backgroundColor:
              mode === "mario"
                ? "#FEF08A"
                : mode === "zelda"
                ? "#A7F3D0"
                : idx % 2 === 0
                ? "#22D3EE"
                : "#C4B5FD",
          }}
        />
      ))}

      {/* === MODO MARIO: Nuvens pixeladas + Colinas Super Mario World no horizonte === */}
      {mode === "mario" && (
        <>
          <svg
            viewBox="0 0 64 24"
            shapeRendering="crispEdges"
            className="absolute top-20 left-[-10%] w-40 opacity-24 animate-cloud-drift"
            style={{ animationPlayState: animState }}
          >
            <rect x="16" y="4" width="24" height="6" fill="#E0F2FE" />
            <rect x="8" y="8" width="44" height="8" fill="#E0F2FE" />
            <rect x="4" y="14" width="52" height="6" fill="#BAE6FD" />
          </svg>
          <svg
            viewBox="0 0 64 24"
            shapeRendering="crispEdges"
            className="absolute top-44 left-[-15%] w-28 opacity-18 animate-cloud-drift-slow"
            style={{ animationPlayState: animState }}
          >
            <rect x="16" y="4" width="24" height="6" fill="#E0F2FE" />
            <rect x="8" y="8" width="44" height="8" fill="#E0F2FE" />
            <rect x="4" y="14" width="52" height="6" fill="#BAE6FD" />
          </svg>

          {/* Panorama pixelado de colinas e arbustos na base da tela */}
          <svg
            viewBox="0 0 320 60"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="absolute inset-x-0 bottom-0 w-full h-28 opacity-45"
          >
            {/* Montanhas distantes */}
            <rect x="18" y="22" width="46" height="38" fill="#1E3A8A" />
            <rect x="26" y="14" width="30" height="8" fill="#1E3A8A" />
            <rect x="34" y="8" width="14" height="6" fill="#2563EB" />

            <rect x="186" y="18" width="60" height="42" fill="#1E3A8A" />
            <rect x="198" y="10" width="36" height="8" fill="#1E3A8A" />
            <rect x="208" y="4" width="16" height="6" fill="#2563EB" />

            {/* Colinas verdes pixeladas em primeiro plano */}
            <rect x="0" y="42" width="320" height="18" fill="#14532D" />
            <rect x="64" y="32" width="44" height="28" fill="#166534" />
            <rect x="74" y="26" width="24" height="6" fill="#15803D" />
            <rect x="254" y="30" width="54" height="30" fill="#166534" />
            <rect x="266" y="24" width="30" height="6" fill="#15803D" />
            {/* Olhinhos sutis de colina SMW */}
            <rect x="82" y="34" width="2" height="5" fill="#052E16" />
            <rect x="88" y="34" width="2" height="5" fill="#052E16" />
          </svg>
        </>
      )}

      {/* === MODO ZELDA: Vaga-lumes dourados + Floresta & Castelo Hyrule ao fundo === */}
      {mode === "zelda" && (
        <>
          {FIREFLIES.map((fly, idx) => (
            <span
              key={idx}
              className="absolute w-2 h-2 rounded-sm bg-amber-300 shadow-[0_0_14px_4px_rgba(251,191,36,0.55)] animate-firefly-float"
              style={{
                left: fly.left,
                top: fly.top,
                animationDelay: fly.delay,
                animationPlayState: animState,
              }}
            />
          ))}

          {/* Silhueta Hyrule Forest + Torres do Castelo ao fundo */}
          <svg
            viewBox="0 0 320 64"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="absolute inset-x-0 bottom-0 w-full h-32 opacity-42"
          >
            {/* Torres do castelo ao centro-direita */}
            <rect x="220" y="20" width="8" height="44" fill="#064E3B" />
            <rect x="222" y="14" width="4" height="6" fill="#047857" />
            <rect x="234" y="12" width="12" height="52" fill="#064E3B" />
            <rect x="237" y="5" width="6" height="7" fill="#059669" />
            <rect x="239" y="2" width="2" height="3" fill="#F59E0B" />
            <rect x="252" y="22" width="8" height="42" fill="#064E3B" />
            {/* Floresta de pinheiros pixelados */}
            <rect x="0" y="44" width="320" height="20" fill="#022C22" />
            {[10, 28, 48, 72, 110, 142, 178, 276, 298].map((x) => (
              <g key={x}>
                <rect x={x + 4} y="30" width="6" height="14" fill="#064E3B" />
                <rect x={x + 2} y="36" width="10" height="10" fill="#065F46" />
                <rect x={x} y="42" width="14" height="8" fill="#022C22" />
              </g>
            ))}
          </svg>
        </>
      )}

      {/* === MODO HYBRID: Skyline Tech + Horizonte Neon + Scanline cinematografica === */}
      {mode === "hybrid" && (
        <>
          <div className="absolute inset-0 optimize-crt-sheen opacity-30" />
          <svg
            viewBox="0 0 320 56"
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            className="absolute inset-x-0 bottom-0 w-full h-28 opacity-35"
          >
            <rect x="0" y="44" width="320" height="12" fill="#0A0E1E" />
            {[
              { x: 12, h: 24, w: 14, lit: "#8B5CF6" },
              { x: 30, h: 34, w: 18, lit: "#22D3EE" },
              { x: 54, h: 20, w: 12, lit: "#8B5CF6" },
              { x: 82, h: 28, w: 16, lit: "#10B981" },
              { x: 214, h: 32, w: 16, lit: "#22D3EE" },
              { x: 236, h: 22, w: 14, lit: "#8B5CF6" },
              { x: 256, h: 38, w: 20, lit: "#A855F7" },
              { x: 282, h: 26, w: 16, lit: "#22D3EE" },
            ].map((b) => (
              <g key={b.x}>
                <rect x={b.x} y={44 - b.h} width={b.w} height={b.h} fill="#0F152B" />
                <rect x={b.x + 2} y={44 - b.h + 4} width="2" height="2" fill={b.lit} opacity="0.8" />
                <rect x={b.x + b.w - 4} y={44 - b.h + 9} width="2" height="2" fill={b.lit} opacity="0.6" />
                <rect x={b.x + 3} y={44 - b.h + 14} width="2" height="2" fill="#E2E8F0" opacity="0.45" />
              </g>
            ))}
            <rect x="0" y="44" width="320" height="1" fill="#8B5CF6" opacity="0.45" />
          </svg>
        </>
      )}
    </div>
  );
}
