import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  FolderKanban,
  GraduationCap,
  Home,
  Send,
  Swords,
  type LucideIcon,
} from "lucide-react";
import {
  TAB_ORDER,
  type ResumeContent,
  type TabId,
  type ThemeMode,
} from "../data/resumeData";

const TAB_ICONS: Record<TabId, LucideIcon> = {
  start: Home,
  experience: Briefcase,
  skills: Swords,
  education: GraduationCap,
  projects: FolderKanban,
  contact: Send,
};
import {
  MatheusPixelAvatar,
  PixelCoinSvg,
  PixelMysteryBlockSvg,
  PixelPipeSvg,
  PixelTriforceSvg,
  type AvatarPose,
} from "./MatheusPixelAvatar";

interface StageTrackRailProps {
  activeTab: TabId;
  mode: ThemeMode;
  content: ResumeContent;
  facing: "left" | "right";
  avatarPose: AvatarPose;
  travelDurationSec: number;
  onSelectTab: (tab: TabId) => void;
  onBonusCoin: () => void;
}

/**
 * Trilho cinematografico de fases 16-Bits:
 * - Avatar do Matheus caminha/salta com duracao proporcional a distancia,
 *   poeira pixel nos pes e arco parabolico natural.
 * - Cada tema transforma o terreno (Circuito Neon / Tijolo + Cano Mario / Pedra + Triforce Zelda).
 */
export function StageTrackRail({
  activeTab,
  mode,
  content,
  facing,
  avatarPose,
  travelDurationSec,
  onSelectTab,
  onBonusCoin,
}: StageTrackRailProps) {
  const prefersReduced = useReducedMotion();
  const [coinPop, setCoinPop] = useState(false);
  const tabButtonRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  // Centraliza automaticamente a aba ativa na barra horizontal em telas mobile
  useEffect(() => {
    const activeBtn = tabButtonRefs.current[activeTab];
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeTab, prefersReduced]);

  const activeIdx = TAB_ORDER.indexOf(activeTab);
  const progressPct = ((activeIdx + 0.5) / TAB_ORDER.length) * 100;

  const handleMysteryHit = () => {
    onBonusCoin();
    setCoinPop(true);
    window.setTimeout(() => setCoinPop(false), 600);
  };

  return (
    <div className="no-print mb-6">
      {/* Pista cenografica onde o personagem 16-Bits percorre as 6 fases */}
      <div
        className={`relative rounded-2xl overflow-hidden mb-3 px-4 pt-3.5 pb-0 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] ${
          mode === "mario"
            ? "bg-gradient-to-b from-sky-800/70 via-blue-950/75 to-slate-950/90 border-2 border-yellow-400/80"
            : mode === "zelda"
            ? "bg-gradient-to-b from-emerald-900/70 via-emerald-950/85 to-teal-950/95 border-2 border-amber-500/80"
            : "bg-[#0F1324]/82 backdrop-blur-xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
        }`}
      >
        {/* Cabecalho da pista */}
        <div className="flex items-center justify-between gap-2 text-[10px] font-pixel-tag tracking-wider text-slate-200/90 mb-2">
          <div className="inline-flex items-center gap-2">
            {mode === "zelda" && <PixelTriforceSvg className="w-4 h-4" />}
            <span>
              {mode === "mario"
                ? `${content.tabs[activeTab].marioWorld} • ${content.tabs[activeTab].label.toUpperCase()}`
                : mode === "zelda"
                ? `HYRULE MAP // ${content.tabs[activeTab].zeldaRoom}`
                : `STAGE 0${activeIdx + 1} / 0${TAB_ORDER.length} — ${content.tabs[activeTab].label.toUpperCase()}`}
            </span>
          </div>

          {mode === "mario" ? (
            <button
              type="button"
              onClick={handleMysteryHit}
              title="Bater no bloco ? (+10 moedas)"
              className="relative inline-flex items-center gap-1.5 text-yellow-300 hover:scale-110 active:-translate-y-1 transition-transform cursor-pointer"
            >
              {coinPop && (
                <motion.span
                  initial={{ opacity: 1, y: 0, scale: 0.9 }}
                  animate={{ opacity: 0, y: -26, scale: 1.15 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="absolute -top-5 right-1 inline-flex items-center gap-0.5 text-[10px] font-pixel text-yellow-300 pointer-events-none"
                >
                  <PixelCoinSvg className="w-3.5 h-3.5" />
                  +100
                </motion.span>
              )}
              <PixelMysteryBlockSvg className="w-6 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
              <span className="hidden sm:inline">BLOCO ?</span>
            </button>
          ) : (
            <span className="font-mono-tech text-[11px] text-slate-300/80 hidden sm:inline">
              {content.ui.keyboardHint}
            </span>
          )}
        </div>

        {/* Area de movimentacao do personagem */}
        <div className="relative h-16 flex items-end">
          {/* Barra de progresso preenchida na pista */}
          <div className="absolute left-4 right-4 bottom-2.5 h-1 rounded-full bg-slate-900/80 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { duration: travelDurationSec, ease: [0.22, 1, 0.36, 1] }
              }
              className={`h-full ${
                mode === "mario"
                  ? "bg-gradient-to-r from-amber-500 to-yellow-300"
                  : mode === "zelda"
                  ? "bg-gradient-to-r from-emerald-500 to-amber-300"
                  : "bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400"
              }`}
            />
          </div>

          {/* Marcos de cada fase ao longo da pista */}
          <div className="absolute inset-x-4 bottom-1 flex items-end justify-between pointer-events-none">
            {TAB_ORDER.map((tab, idx) => {
              const reached = idx <= activeIdx;
              const isCurrent = idx === activeIdx;
              if (mode === "mario") {
                return (
                  <div
                    key={tab}
                    className={`transition-opacity ${
                      isCurrent ? "opacity-100" : reached ? "opacity-70" : "opacity-35"
                    }`}
                  >
                    <PixelPipeSvg className="w-6 h-4" />
                  </div>
                );
              }
              return (
                <span
                  key={tab}
                  className={`w-3 h-3 rounded-sm border transition-all ${
                    isCurrent
                      ? mode === "zelda"
                        ? "bg-amber-300 border-amber-100 scale-125 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
                        : "bg-cyan-300 border-white scale-125 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                      : reached
                      ? mode === "zelda"
                        ? "bg-emerald-400 border-amber-400"
                        : "bg-violet-400 border-violet-200/60"
                      : "bg-slate-800 border-slate-600"
                  }`}
                />
              );
            })}
          </div>

          {/* Personagem Matheus 16-Bits deslizando/pulando suavemente */}
          <motion.div
            animate={{
              left: `${progressPct}%`,
              y:
                !prefersReduced && avatarPose === "jump"
                  ? [0, -18, 0]
                  : 0,
            }}
            transition={
              prefersReduced
                ? { duration: 0.04 }
                : {
                    left: {
                      duration: travelDurationSec,
                      ease: [0.25, 0.9, 0.35, 1],
                    },
                    y: {
                      duration: Math.max(0.68, travelDurationSec * 0.92),
                      ease: "easeInOut",
                    },
                  }
            }
            className="absolute bottom-0.5 -translate-x-1/2 pointer-events-none z-20"
          >
            <MatheusPixelAvatar
              pose={avatarPose}
              facing={facing}
              mode={mode}
              size={50}
              showDust
            />
          </motion.div>
        </div>

        {/* Terreno tematico na base da pista */}
        <div
          className={
            mode === "mario"
              ? "mario-grass-brick h-4 -mx-4 mt-1"
              : mode === "zelda"
              ? "h-2.5 -mx-4 mt-1 bg-gradient-to-r from-amber-600/85 via-emerald-500/80 to-amber-600/85 border-t-2 border-amber-300/75"
              : "h-1.5 -mx-4 mt-1 bg-gradient-to-r from-violet-500/50 via-cyan-400/85 to-emerald-400/50"
          }
        />
      </div>

      {/* Barra de Abas com pílula física de mola */}
      <nav
        aria-label="Seções do currículo"
        className={`flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-2xl ${
          mode === "mario"
            ? "bg-slate-950/92 border-2 border-yellow-400/80 shadow-[0_6px_0_rgba(7,11,25,0.85)]"
            : mode === "zelda"
            ? "bg-emerald-950/92 border-2 border-amber-500/80 shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
            : "bg-[#0F1324]/85 backdrop-blur-xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_28px_rgba(0,0,0,0.4)]"
        }`}
      >
        {TAB_ORDER.map((tabId, idx) => {
          const isActive = activeTab === tabId;
          const tabMeta = content.tabs[tabId];
          const TabIcon = TAB_ICONS[tabId];
          return (
            <button
              key={tabId}
              ref={(el) => {
                tabButtonRefs.current[tabId] = el;
              }}
              type="button"
              onClick={() => onSelectTab(tabId)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex-1 min-w-[104px] flex flex-col items-center justify-center px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer select-none active:scale-[0.98] ${
                isActive ? "text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="curriculo-active-tab-pill"
                  aria-hidden="true"
                  transition={
                    prefersReduced
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 420, damping: 32, mass: 0.85 }
                  }
                  className={`absolute inset-0 rounded-xl forced-colors:border-[CanvasText] ${
                    mode === "mario"
                      ? "bg-gradient-to-b from-red-500 to-red-700 border-2 border-yellow-300 shadow-[0_3px_0_#7f1d1d]"
                      : mode === "zelda"
                      ? "bg-gradient-to-b from-emerald-600 to-emerald-800 border-2 border-amber-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                      : "bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#06B6D4] border border-white/25 shadow-[0_0_24px_-4px_rgba(139,92,246,0.7),inset_0_1px_0_rgba(255,255,255,0.28)]"
                  }`}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1 text-[9px] font-pixel-tag opacity-85 leading-none mb-1">
                <TabIcon className="w-3 h-3" aria-hidden="true" />
                <span>{mode === "mario" ? `1-${idx + 1}` : `0${idx + 1}`}</span>
              </span>
              <span className="relative z-10 tracking-wide whitespace-nowrap">
                {tabMeta.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
