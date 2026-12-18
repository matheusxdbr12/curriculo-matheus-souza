import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ThemeMode } from "../data/resumeData";

export type AvatarPose = "idle" | "walk" | "jump" | "wave" | "victory";

interface MatheusPixelAvatarProps {
  pose?: AvatarPose;
  facing?: "right" | "left";
  mode?: ThemeMode;
  size?: number;
  showDust?: boolean;
  className?: string;
}

/**
 * Sprite Pixel-Art 16-Bits (grade 32x36, shape-rendering="crispEdges")
 * fiel aos tracos fisicos reais de Matheus de Souza:
 * - Cabelo curto escuro com degradê/fade lateral em 3 tons
 * - Fone over-ear preto fosco com hastes metalicas e micro-LED tematico
 * - Rosto oliva-claro com sombreamento 16-bit, sobrancelhas marcadas e piscada suave (3 fases)
 * - Barba cheia curta bem aparada + bigode + cavanhaque com textura realista
 * - Camisa polo preta com gola dobrada, alcas de mochila preta com fivela e tenis detalhados
 * - Ciclo de caminhada fluido em 4 quadros + squash-and-stretch organico via Motion.
 */
export function MatheusPixelAvatar({
  pose = "idle",
  facing = "right",
  mode = "hybrid",
  size = 128,
  showDust = false,
  className = "",
}: MatheusPixelAvatarProps) {
  const prefersReduced = useReducedMotion();
  const [walkFrame, setWalkFrame] = useState(0);
  const [blinkPhase, setBlinkPhase] = useState<0 | 1 | 2>(0); // 0=aberto, 1=meio, 2=fechado

  // Ciclo cadenciado e harmonico de 4 quadros (caminhada serena, aceno gentil)
  useEffect(() => {
    if (prefersReduced) return;
    const ms =
      pose === "walk"
        ? 190
        : pose === "wave"
        ? 320
        : pose === "victory"
        ? 440
        : 650;
    const id = window.setInterval(() => {
      setWalkFrame((f) => (f + 1) % 4);
    }, ms);
    return () => window.clearInterval(id);
  }, [pose, prefersReduced]);

  // Piscada serena e natural em 3 etapas
  useEffect(() => {
    if (prefersReduced) return;
    let t1: number | undefined;
    let t2: number | undefined;
    let t3: number | undefined;
    const id = window.setInterval(() => {
      setBlinkPhase(1);
      t1 = window.setTimeout(() => setBlinkPhase(2), 75);
      t2 = window.setTimeout(() => setBlinkPhase(1), 195);
      t3 = window.setTimeout(() => setBlinkPhase(0), 275);
    }, 4400);
    return () => {
      window.clearInterval(id);
      if (t1) window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
      if (t3) window.clearTimeout(t3);
    };
  }, [prefersReduced]);

  const ledColor =
    mode === "mario" ? "#FACC15" : mode === "zelda" ? "#34D399" : "#22D3EE";
  const badgeMain =
    mode === "mario" ? "#EF4444" : mode === "zelda" ? "#F59E0B" : "#8B5CF6";
  const accentTrim =
    mode === "mario" ? "#FACC15" : mode === "zelda" ? "#10B981" : "#38BDF8";

  const isWalking = pose === "walk";
  const isJumping = pose === "jump";
  const isWaving = pose === "wave";
  const isVictory = pose === "victory";

  // Sem salto inteiro interno no SVG (evita double-bobbing; Motion cuida da curva suave a 60 FPS)
  const strideY = 0;

  const waveOffset = isWaving ? (walkFrame % 2 === 0 ? 0 : 1) : 0;

  const wrapperAnimate = prefersReduced
    ? { scaleX: facing === "left" ? -1 : 1, scaleY: 1, y: 0 }
    : isJumping
    ? {
        scaleX: facing === "left" ? [-1, -1.045, -0.96, -1] : [1, 1.045, 0.96, 1],
        scaleY: [1, 0.94, 1.055, 1],
        y: [0, 0.5, -6, 0],
      }
    : isWalking
    ? {
        scaleX: facing === "left" ? -1 : 1,
        scaleY: [1, 1.018, 0.99, 1.018, 1],
        y: [0, -1.4, 0, -1.4, 0],
      }
    : isVictory
    ? {
        scaleX: facing === "left" ? -1 : 1,
        scaleY: [1, 1.022, 1],
        y: [0, -2.2, 0],
      }
    : {
        // Respiracao calma e harmonica em idle
        scaleX: facing === "left" ? -1 : 1,
        scaleY: [1, 1.013, 1],
        y: [0, -1, 0],
      };

  const wrapperTransition = prefersReduced
    ? { duration: 0.01 }
    : isJumping
    ? { duration: 0.72, ease: [0.25, 0.9, 0.35, 1] as const }
    : isWalking
    ? {
        scaleX: { type: "spring" as const, stiffness: 220, damping: 26 },
        scaleY: { duration: 0.76, repeat: Infinity, ease: "easeInOut" as const },
        y: { duration: 0.76, repeat: Infinity, ease: "easeInOut" as const },
      }
    : isVictory
    ? {
        scaleX: { type: "spring" as const, stiffness: 220, damping: 26 },
        scaleY: { duration: 2.0, repeat: Infinity, ease: "easeInOut" as const },
        y: { duration: 2.0, repeat: Infinity, ease: "easeInOut" as const },
      }
    : {
        scaleX: { type: "spring" as const, stiffness: 220, damping: 26 },
        scaleY: { duration: 3.8, repeat: Infinity, ease: "easeInOut" as const },
        y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" as const },
      };

  return (
    <div
      className={`relative inline-flex items-end justify-center select-none ${className}`.trim()}
      style={{
        width: size,
        height: Math.round((size * 36) / 32),
      }}
    >
      {/* Nuvens sutis de poeira pixel ao correr/saltar */}
      {showDust && !prefersReduced && (isWalking || isJumping) && (
        <motion.svg
          key={`${pose}-${walkFrame}`}
          initial={{ opacity: 0.5, x: facing === "right" ? -4 : 4, scale: 0.72 }}
          animate={{ opacity: 0, x: facing === "right" ? -12 : 12, scale: 1.15 }}
          transition={{ duration: 0.58, ease: "easeOut" }}
          viewBox="0 0 12 8"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="absolute bottom-1 pointer-events-none w-4 h-3"
          style={{
            left: facing === "right" ? "10%" : undefined,
            right: facing === "left" ? "10%" : undefined,
          }}
        >
          <rect x="2" y="4" width="4" height="3" fill="rgba(226,232,240,0.45)" />
          <rect x="5" y="2" width="4" height="4" fill="rgba(248,250,252,0.55)" />
          <rect x="8" y="4" width="3" height="3" fill="rgba(203,213,225,0.4)" />
        </motion.svg>
      )}

      {/* Sombra dinamica no solo */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? { scaleX: 1, opacity: 0.45 }
            : isJumping
            ? { scaleX: [1, 0.72, 1], opacity: [0.46, 0.25, 0.46] }
            : { scaleX: [1, 0.96, 1], opacity: [0.44, 0.38, 0.44] }
        }
        transition={{
          duration: isJumping ? 0.72 : 3.8,
          repeat: isJumping ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0.5 rounded-full bg-black/60 blur-[1px]"
        style={{
          width: Math.round(size * 0.56),
          height: Math.max(4, Math.round(size * 0.08)),
        }}
      />

      {/* Sprite Vetorial 32x36 */}
      <motion.div
        animate={wrapperAnimate}
        transition={wrapperTransition}
        style={{ transformOrigin: "bottom center" }}
        className="relative z-10"
      >
        <svg
          width={size}
          height={Math.round((size * 36) / 32)}
          viewBox="0 0 32 36"
          shapeRendering="crispEdges"
          aria-label="Avatar 16-Bits de Matheus de Souza"
          style={{
            imageRendering: "pixelated",
            filter:
              mode === "mario"
                ? "drop-shadow(0 0 1px #090D16) drop-shadow(0 4px 10px rgba(250,204,21,0.22))"
                : mode === "zelda"
                ? "drop-shadow(0 0 1px #022C22) drop-shadow(0 4px 10px rgba(52,211,153,0.24))"
                : "drop-shadow(0 0 1px #05070E) drop-shadow(0 6px 14px rgba(139,92,246,0.28))",
          }}
        >
          {/* Brilhos / Estrelas pixel em poses especiais */}
          {(isVictory || isJumping) && (
            <g>
              <rect x="3" y={3 + (walkFrame % 2)} width="2" height="2" fill={ledColor} />
              <rect x="27" y={4 - (walkFrame % 2)} width="2" height="2" fill="#FACC15" />
              <rect x="6" y="7" width="1" height="1" fill="#FFFFFF" />
              <rect x="25" y="9" width="1" height="1" fill="#FFFFFF" />
            </g>
          )}

          <g transform={`translate(0, ${strideY})`}>
            {/* === ARCO DO FONE OVER-EAR PRETO FOSCO === */}
            <rect x="10" y="1" width="12" height="1" fill="#0B0F19" />
            <rect x="8" y="2" width="16" height="2" fill="#161D2E" />
            <rect x="10" y="2" width="12" height="1" fill="#334155" />
            <rect x="7" y="3" width="2" height="3" fill="#0F172A" />
            <rect x="23" y="3" width="2" height="3" fill="#0F172A" />
            {/* Dobradicas metalicas da haste */}
            <rect x="7" y="5" width="2" height="1" fill="#64748B" />
            <rect x="23" y="5" width="2" height="1" fill="#64748B" />

            {/* === CABELO CURTO ESCURO + FADE LATERAL REALISTA === */}
            <rect x="10" y="3" width="12" height="2" fill="#18120F" />
            <rect x="9" y="4" width="14" height="3" fill="#231B16" />
            {/* Textura/luz natural do cabelo no topo */}
            <rect x="11" y="4" width="4" height="1" fill="#3B2E27" />
            <rect x="17" y="4" width="3" height="1" fill="#332721" />
            {/* Degrade lateral (fade curto da foto) */}
            <rect x="9" y="7" width="1" height="3" fill="#46372F" />
            <rect x="22" y="7" width="1" height="3" fill="#46372F" />
            <rect x="9" y="9" width="1" height="2" fill="#7C5E4D" />
            <rect x="22" y="9" width="1" height="2" fill="#7C5E4D" />

            {/* === CONCHAS OVER-EAR DO HEADSET (ESQUERDA & DIREITA) === */}
            {/* Concha esquerda */}
            <rect x="5" y="6" width="3" height="9" fill="#090D16" />
            <rect x="6" y="7" width="3" height="7" fill="#1E293B" />
            <rect x="7" y="8" width="1" height="5" fill="#475569" />
            <rect x="5" y="10" width="1" height="2" fill={ledColor} />
            {/* Concha direita */}
            <rect x="24" y="6" width="3" height="9" fill="#090D16" />
            <rect x="23" y="7" width="3" height="7" fill="#1E293B" />
            <rect x="24" y="8" width="1" height="5" fill="#475569" />
            <rect x="26" y="10" width="1" height="2" fill={ledColor} />

            {/* === ROSTO (PELE OLIVA-CLARA COM SOMBREAMENTO 16-BIT) === */}
            <rect x="10" y="6" width="12" height="11" fill="#E8B89C" />
            <rect x="9" y="8" width="14" height="7" fill="#E8B89C" />
            {/* Iluminacao testa e macas do rosto */}
            <rect x="11" y="6" width="6" height="2" fill="#F4CBB2" />
            <rect x="10" y="11" width="2" height="2" fill="#F0C3A8" />
            <rect x="20" y="11" width="2" height="2" fill="#F0C3A8" />
            {/* Contorno suave lateral e ponte do nariz */}
            <rect x="10" y="7" width="1" height="2" fill="#D5A082" />
            <rect x="21" y="7" width="1" height="2" fill="#D5A082" />
            <rect x="15" y="9" width="2" height="3" fill="#D8A385" />
            <rect x="16" y="11" width="1" height="1" fill="#C98F70" />

            {/* === SOBRANCELHAS ESCURAS MARCADAS === */}
            <rect x="10" y="8" width="4" height="1" fill="#1D1511" />
            <rect x="18" y="8" width="4" height="1" fill="#1D1511" />
            <rect x="13" y="9" width="1" height="1" fill="#2F231D" />
            <rect x="18" y="9" width="1" height="1" fill="#2F231D" />

            {/* === OLHOS COM PISCADA SUAVE DE 3 FASES === */}
            {blinkPhase === 2 ? (
              <g>
                <rect x="11" y="11" width="3" height="1" fill="#1F1713" />
                <rect x="18" y="11" width="3" height="1" fill="#1F1713" />
              </g>
            ) : blinkPhase === 1 ? (
              <g>
                <rect x="11" y="10" width="3" height="1" fill="#D5A082" />
                <rect x="11" y="11" width="3" height="1" fill="#1A1310" />
                <rect x="18" y="10" width="3" height="1" fill="#D5A082" />
                <rect x="18" y="11" width="3" height="1" fill="#1A1310" />
              </g>
            ) : (
              <g>
                {/* Esclera + iris escura + brilho */}
                <rect x="11" y="10" width="3" height="2" fill="#F8FAFC" />
                <rect x="12" y="10" width="2" height="2" fill="#1A1310" />
                <rect x="12" y="10" width="1" height="1" fill="#FFFFFF" />

                <rect x="18" y="10" width="3" height="2" fill="#F8FAFC" />
                <rect x="19" y="10" width="2" height="2" fill="#1A1310" />
                <rect x="19" y="10" width="1" height="1" fill="#FFFFFF" />
              </g>
            )}

            {/* === BARBA CHEIA CURTA APARADA + BIGODE + CAVANHAQUE === */}
            {/* Costeletas e linha da mandibula */}
            <rect x="9" y="11" width="1" height="4" fill="#2A201B" />
            <rect x="22" y="11" width="1" height="4" fill="#2A201B" />
            <rect x="10" y="13" width="2" height="3" fill="#2A201B" />
            <rect x="20" y="13" width="2" height="3" fill="#2A201B" />
            {/* Sombreamento suave na transicao bochecha -> barba */}
            <rect x="10" y="12" width="1" height="1" fill="#594338" />
            <rect x="21" y="12" width="1" height="1" fill="#594338" />
            {/* Bigode bem desenhado */}
            <rect x="12" y="13" width="8" height="1" fill="#221914" />
            <rect x="13" y="13" width="2" height="1" fill="#362820" />
            {/* Boca / Expressao */}
            {isWaving || isVictory || isJumping ? (
              <g>
                <rect x="13" y="14" width="6" height="1" fill="#FFFFFF" />
                <rect x="12" y="14" width="1" height="1" fill="#221914" />
                <rect x="19" y="14" width="1" height="1" fill="#221914" />
              </g>
            ) : (
              <rect x="13" y="14" width="6" height="1" fill="#B5765E" />
            )}
            {/* Queixo + cavanhaque + contorno inferior */}
            <rect x="11" y="15" width="10" height="2" fill="#211813" />
            <rect x="12" y="17" width="8" height="1" fill="#17110D" />
            <rect x="15" y="15" width="2" height="2" fill="#17110D" />
            <rect x="13" y="16" width="2" height="1" fill="#362820" />
            <rect x="18" y="16" width="1" height="1" fill="#362820" />

            {/* === PESCOCO === */}
            <rect x="13" y="18" width="6" height="2" fill="#D59E80" />
            <rect x="14" y="18" width="4" height="1" fill="#BA8265" />

            {/* === TRONCO: POLO PRETA + GOLA + MOCHILA COM FIVELA === */}
            <rect x="9" y="20" width="14" height="8" fill="#10131C" />
            <rect x="10" y="20" width="12" height="7" fill="#171C29" />
            {/* Gola polo aberta em V */}
            <rect x="12" y="19" width="3" height="2" fill="#272F45" />
            <rect x="17" y="19" width="3" height="2" fill="#272F45" />
            <rect x="15" y="20" width="2" height="2" fill="#E0AD90" />
            <rect x="15" y="22" width="2" height="1" fill="#272F45" />
            {/* Alcas da mochila preta (fiel a foto) + fivelas prateadas */}
            <rect x="10" y="20" width="2" height="8" fill="#07090E" />
            <rect x="20" y="20" width="2" height="8" fill="#07090E" />
            <rect x="10" y="24" width="2" height="1" fill="#64748B" />
            <rect x="20" y="24" width="2" height="1" fill="#64748B" />
            {/* Cracha / Insignia tematica no peito */}
            <rect x="17" y="23" width="2" height="2" fill={badgeMain} />
            <rect x="17" y="23" width="1" height="1" fill="#FFFFFF" opacity={0.7} />
            {/* Barra inferior / cinto com destaque sutil */}
            <rect x="9" y="27" width="14" height="1" fill={accentTrim} opacity={0.85} />

            {/* === BRACOS (4-FRAME WALK / JUMP / WAVE / VICTORY) === */}
            {isJumping || isVictory ? (
              <g>
                {/* Braco esquerdo erguido */}
                <rect x="6" y="15" width="3" height="7" fill="#151926" />
                <rect x="6" y="13" width="3" height="2" fill="#E8B89C" />
                {/* Braco direito erguido (punho classico) */}
                <rect x="23" y="14" width="3" height="8" fill="#151926" />
                <rect x="23" y="12" width="3" height="2" fill="#E8B89C" />
              </g>
            ) : isWaving ? (
              <g>
                <rect x="6" y="20" width="3" height="6" fill="#151926" />
                <rect x="6" y="26" width="3" height="2" fill="#E8B89C" />
                {/* Braco direito acenando suavemente */}
                <rect x="23" y="16" width="3" height="6" fill="#151926" />
                <rect x={24 + waveOffset} y="13" width="3" height="3" fill="#E8B89C" />
              </g>
            ) : isWalking ? (
              walkFrame === 0 ? (
                <g>
                  <rect x="6" y="21" width="3" height="6" fill="#151926" />
                  <rect x="6" y="27" width="3" height="2" fill="#E8B89C" />
                  <rect x="23" y="19" width="3" height="5" fill="#151926" />
                  <rect x="23" y="24" width="3" height="2" fill="#E8B89C" />
                </g>
              ) : walkFrame === 2 ? (
                <g>
                  <rect x="6" y="19" width="3" height="5" fill="#151926" />
                  <rect x="6" y="24" width="3" height="2" fill="#E8B89C" />
                  <rect x="23" y="21" width="3" height="6" fill="#151926" />
                  <rect x="23" y="27" width="3" height="2" fill="#E8B89C" />
                </g>
              ) : (
                <g>
                  <rect x="6" y="20" width="3" height="6" fill="#151926" />
                  <rect x="6" y="26" width="3" height="2" fill="#E8B89C" />
                  <rect x="23" y="20" width="3" height="6" fill="#151926" />
                  <rect x="23" y="26" width="3" height="2" fill="#E8B89C" />
                </g>
              )
            ) : (
              <g>
                <rect x="6" y="20" width="3" height="6" fill="#151926" />
                <rect x="6" y="26" width="3" height="2" fill="#E8B89C" />
                <rect x="23" y="20" width="3" height="6" fill="#151926" />
                <rect x="23" y="26" width="3" height="2" fill="#E8B89C" />
              </g>
            )}

            {/* === PERNAS & TENIS (4-FRAME WALK FLUIDO / JUMP / IDLE) === */}
            {isJumping ? (
              <g>
                <rect x="9" y="28" width="5" height="4" fill="#1E293B" />
                <rect x="18" y="28" width="5" height="3" fill="#1E293B" />
                <rect x="8" y="32" width="6" height="2" fill="#0F172A" />
                <rect x="8" y="33" width="6" height="1" fill="#E2E8F0" />
                <rect x="19" y="31" width="6" height="2" fill="#0F172A" />
                <rect x="19" y="32" width="6" height="1" fill="#E2E8F0" />
              </g>
            ) : isWalking && walkFrame === 0 ? (
              <g>
                {/* Passo 1: perna esquerda atras, direita frente */}
                <rect x="9" y="28" width="5" height="5" fill="#1E293B" />
                <rect x="18" y="28" width="5" height="4" fill="#27364F" />
                <rect x="7" y="33" width="6" height="2" fill="#0F172A" />
                <rect x="7" y="34" width="6" height="1" fill="#CBD5E1" />
                <rect x="19" y="32" width="6" height="2" fill="#0F172A" />
                <rect x="19" y="33" width="6" height="1" fill="#FFFFFF" />
              </g>
            ) : isWalking && walkFrame === 2 ? (
              <g>
                {/* Passo 3: perna esquerda frente, direita atras */}
                <rect x="9" y="28" width="5" height="4" fill="#27364F" />
                <rect x="18" y="28" width="5" height="5" fill="#1E293B" />
                <rect x="7" y="32" width="6" height="2" fill="#0F172A" />
                <rect x="7" y="33" width="6" height="1" fill="#FFFFFF" />
                <rect x="19" y="33" width="6" height="2" fill="#0F172A" />
                <rect x="19" y="34" width="6" height="1" fill="#CBD5E1" />
              </g>
            ) : (
              <g>
                {/* Passagem / Base firme */}
                <rect x="10" y="28" width="5" height="5" fill="#1E293B" />
                <rect x="17" y="28" width="5" height="5" fill="#1E293B" />
                <rect x="11" y="28" width="1" height="4" fill="#334155" />
                <rect x="18" y="28" width="1" height="4" fill="#334155" />
                <rect x="9" y="33" width="6" height="2" fill="#0F172A" />
                <rect x="9" y="34" width="6" height="1" fill="#E2E8F0" />
                <rect x="17" y="33" width="6" height="2" fill="#0F172A" />
                <rect x="17" y="34" width="6" height="1" fill="#E2E8F0" />
              </g>
            )}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

/* === ICONES PIXEL-ART 16-BITS NITIDOS PARA OS 3 MODOS === */

export function PixelCoinSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="1" width="4" height="1" fill="#F59E0B" />
      <rect x="3" y="2" width="6" height="8" fill="#FACC15" />
      <rect x="2" y="3" width="8" height="6" fill="#FACC15" />
      <rect x="4" y="10" width="4" height="1" fill="#B45309" />
      <rect x="5" y="3" width="2" height="6" fill="#FEF08A" />
      <rect x="7" y="3" width="1" height="6" fill="#D97706" />
    </svg>
  );
}

export function PixelHeartSvg({
  filled = true,
  className = "w-4 h-4",
}: {
  filled?: boolean;
  className?: string;
}) {
  const main = filled ? "#EF4444" : "#334155";
  const hi = filled ? "#FCA5A5" : "#475569";
  const dark = filled ? "#991B1B" : "#1E293B";
  return (
    <svg viewBox="0 0 12 11" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="1" width="3" height="1" fill={main} />
      <rect x="7" y="1" width="3" height="1" fill={main} />
      <rect x="1" y="2" width="10" height="3" fill={main} />
      <rect x="2" y="5" width="8" height="2" fill={main} />
      <rect x="3" y="7" width="6" height="1" fill={main} />
      <rect x="4" y="8" width="4" height="1" fill={dark} />
      <rect x="5" y="9" width="2" height="1" fill={dark} />
      <rect x="2" y="2" width="2" height="1" fill={hi} />
    </svg>
  );
}

export function PixelRupeeSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="1" width="2" height="1" fill="#A7F3D0" />
      <rect x="3" y="2" width="4" height="2" fill="#34D399" />
      <rect x="2" y="4" width="6" height="6" fill="#10B981" />
      <rect x="3" y="10" width="4" height="2" fill="#059669" />
      <rect x="4" y="12" width="2" height="1" fill="#047857" />
      <rect x="4" y="4" width="2" height="5" fill="#6EE7B7" />
    </svg>
  );
}

export function PixelChestSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="2" width="14" height="10" fill="#92400E" />
      <rect x="2" y="3" width="12" height="3" fill="#B45309" />
      <rect x="1" y="2" width="14" height="2" fill="#F59E0B" />
      <rect x="1" y="6" width="14" height="2" fill="#F59E0B" />
      <rect x="1" y="11" width="14" height="1" fill="#78350F" />
      <rect x="6" y="5" width="4" height="4" fill="#FACC15" />
      <rect x="7" y="6" width="2" height="2" fill="#1E293B" />
    </svg>
  );
}

export function PixelMysteryBlockSvg({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="0" y="0" width="16" height="16" fill="#78350F" />
      <rect x="1" y="1" width="14" height="14" fill="#F59E0B" />
      <rect x="1" y="1" width="14" height="1" fill="#FEF08A" />
      <rect x="1" y="1" width="1" height="14" fill="#FEF08A" />
      <rect x="2" y="2" width="1" height="1" fill="#78350F" />
      <rect x="13" y="2" width="1" height="1" fill="#78350F" />
      <rect x="2" y="13" width="1" height="1" fill="#78350F" />
      <rect x="13" y="13" width="1" height="1" fill="#78350F" />
      <rect x="5" y="4" width="6" height="2" fill="#FFFBEB" />
      <rect x="9" y="6" width="2" height="2" fill="#FFFBEB" />
      <rect x="7" y="7" width="3" height="2" fill="#FFFBEB" />
      <rect x="7" y="10" width="2" height="2" fill="#FFFBEB" />
    </svg>
  );
}

export function PixelTriforceSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Topo */}
      <rect x="7" y="1" width="2" height="1" fill="#FEF08A" />
      <rect x="6" y="2" width="4" height="2" fill="#FACC15" />
      <rect x="5" y="4" width="6" height="2" fill="#F59E0B" />
      {/* Base esquerda */}
      <rect x="4" y="7" width="2" height="1" fill="#FEF08A" />
      <rect x="3" y="8" width="4" height="2" fill="#FACC15" />
      <rect x="2" y="10" width="6" height="2" fill="#F59E0B" />
      {/* Base direita */}
      <rect x="10" y="7" width="2" height="1" fill="#FEF08A" />
      <rect x="9" y="8" width="4" height="2" fill="#FACC15" />
      <rect x="8" y="10" width="6" height="2" fill="#F59E0B" />
    </svg>
  );
}

export function PixelPipeSvg({ className = "w-8 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="1" width="18" height="5" fill="#15803D" />
      <rect x="2" y="2" width="16" height="3" fill="#22C55E" />
      <rect x="4" y="2" width="3" height="3" fill="#86EFAC" />
      <rect x="14" y="2" width="3" height="3" fill="#166534" />
      <rect x="3" y="6" width="14" height="8" fill="#15803D" />
      <rect x="4" y="6" width="12" height="8" fill="#22C55E" />
      <rect x="5" y="6" width="2" height="8" fill="#86EFAC" />
      <rect x="13" y="6" width="3" height="8" fill="#166534" />
    </svg>
  );
}
