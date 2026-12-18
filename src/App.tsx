import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Gamepad2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Printer,
  Search,
  Share2,
  Shield,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  PROFILE_CONSTANTS,
  RESUME_CONTENT,
  TAB_ORDER,
  type Lang,
  type TabId,
  type ThemeMode,
} from "./data/resumeData";
import {
  MatheusPixelAvatar,
  PixelChestSvg,
  PixelCoinSvg,
  PixelHeartSvg,
  PixelPipeSvg,
  PixelRupeeSvg,
  PixelTriforceSvg,
  type AvatarPose,
} from "./components/MatheusPixelAvatar";
import { StageTrackRail } from "./components/StageTrackRail";
import { PrintableResume } from "./components/PrintableResume";
import { RetroAtmosphereBackdrop } from "./components/RetroAtmosphereBackdrop";
import { RetroSpotlightPanel } from "./components/RetroSpotlightPanel";
import {
  ProjectPixelBanner,
  SaveCrystalSvg,
} from "./components/ProjectPixelArt";
import { playCoinSfx, playJumpSfx, playStageSfx } from "./lib/retroAudio";
import {
  buildShareableUrl,
  persistPreferences,
  resolveInitialState,
  syncUrlState,
} from "./lib/urlState";

const THEME_OPTIONS: Array<{
  id: ThemeMode;
  label: string;
  short: string;
}> = [
  { id: "hybrid", label: "Dark-Arcade", short: "Arcade" },
  { id: "mario", label: "16-Bit Mario", short: "Mario" },
  { id: "zelda", label: "16-Bit Zelda", short: "Zelda" },
];

export default function App() {
  const prefersReduced = useReducedMotion();
  const [initialState] = useState(() => resolveInitialState());
  const [lang, setLang] = useState<Lang>(initialState.lang);
  const [mode, setMode] = useState<ThemeMode>(initialState.mode);
  const [activeTab, setActiveTab] = useState<TabId>(initialState.tab);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [avatarPose, setAvatarPose] = useState<AvatarPose>(
    initialState.tab === "contact" ? "victory" : "idle"
  );
  const [travelDurationSec, setTravelDurationSec] = useState(0.76);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [bgPaused, setBgPaused] = useState(false);
  const [coins, setCoins] = useState(40);
  const [speechIdx, setSpeechIdx] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const [linkShared, setLinkShared] = useState(false);
  const [pitchCopied, setPitchCopied] = useState(false);
  const [skillQuery, setSkillQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState("");
  const poseTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const content = RESUME_CONTENT[lang];
  const locationText =
    lang === "pt" ? PROFILE_CONSTANTS.locationPt : PROFILE_CONSTANTS.locationEn;
  const officialPdfHref =
    lang === "pt"
      ? "./cv/Curriculo-Matheus-de-Souza-PT.pdf"
      : "./cv/Curriculum-Matheus-de-Souza-EN.pdf";
  const officialPdfName =
    lang === "pt"
      ? "Curriculo-Matheus-de-Souza-PT.pdf"
      : "Curriculum-Matheus-de-Souza-EN.pdf";

  // Persiste preferencias no localStorage e sincroniza URL (?mode=&lang=#tab) + <html lang>
  useEffect(() => {
    persistPreferences(mode, lang);
    syncUrlState(mode, lang, activeTab);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [mode, lang, activeTab]);

  const schedulePoseReset = useCallback(
    (delayMs: number, fallback: AvatarPose = "idle") => {
      if (poseTimerRef.current) {
        window.clearTimeout(poseTimerRef.current);
      }
      poseTimerRef.current = window.setTimeout(() => {
        setAvatarPose(fallback);
      }, delayMs);
    },
    []
  );

  const handleSelectTab = useCallback(
    (nextTab: TabId) => {
      if (nextTab === activeTab) return;
      const fromIdx = TAB_ORDER.indexOf(activeTab);
      const toIdx = TAB_ORDER.indexOf(nextTab);
      const dir: 1 | -1 = toIdx > fromIdx ? 1 : -1;
      const dist = Math.abs(toIdx - fromIdx);
      const travelSec = Math.min(1.25, 0.72 + dist * 0.12);

      setDirection(dir);
      setFacing(dir === 1 ? "right" : "left");
      setTravelDurationSec(travelSec);
      setActiveTab(nextTab);
      setCoins((c) => c + 1);
      setLiveStatus(content.tabs[nextTab].label);

      playStageSfx(mode, sfxEnabled);

      const settleDelayMs = Math.round(travelSec * 1000) + 60;
      if (nextTab === "contact") {
        setAvatarPose("jump");
        schedulePoseReset(settleDelayMs, "victory");
      } else if (mode === "mario") {
        setAvatarPose("jump");
        schedulePoseReset(settleDelayMs, "idle");
      } else {
        setAvatarPose("walk");
        schedulePoseReset(settleDelayMs, "idle");
      }
    },
    [activeTab, content.tabs, mode, schedulePoseReset, sfxEnabled]
  );

  // Atalhos de teclado: Setas ← → e teclas 1..6
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        const idx = TAB_ORDER.indexOf(activeTab);
        handleSelectTab(TAB_ORDER[(idx + 1) % TAB_ORDER.length]);
      } else if (e.key === "ArrowLeft") {
        const idx = TAB_ORDER.indexOf(activeTab);
        handleSelectTab(
          TAB_ORDER[(idx - 1 + TAB_ORDER.length) % TAB_ORDER.length]
        );
      } else if (/^[1-6]$/.test(e.key)) {
        const targetTab = TAB_ORDER[Number(e.key) - 1];
        if (targetTab) handleSelectTab(targetTab);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, handleSelectTab]);

  useEffect(() => {
    return () => {
      if (poseTimerRef.current) window.clearTimeout(poseTimerRef.current);
    };
  }, []);

  const handleAvatarInteract = () => {
    setSpeechIdx((i) => (i + 1) % content.avatarSpeech.length);
    setCoins((c) => c + 5);
    if (mode === "mario") {
      playJumpSfx(sfxEnabled);
      setAvatarPose("jump");
      schedulePoseReset(760, activeTab === "contact" ? "victory" : "idle");
    } else {
      playCoinSfx(sfxEnabled);
      setAvatarPose("wave");
      schedulePoseReset(1350, activeTab === "contact" ? "victory" : "idle");
    }
  };

  const handleEmote = (targetPose: AvatarPose) => {
    setSpeechIdx((i) => (i + 1) % content.avatarSpeech.length);
    setCoins((c) => c + 3);
    if (targetPose === "jump") {
      playJumpSfx(sfxEnabled);
      setAvatarPose("jump");
      schedulePoseReset(780, activeTab === "contact" ? "victory" : "idle");
    } else if (targetPose === "victory") {
      playStageSfx(mode, sfxEnabled);
      setAvatarPose("victory");
      schedulePoseReset(1800, activeTab === "contact" ? "victory" : "idle");
    } else {
      playCoinSfx(sfxEnabled);
      setAvatarPose("wave");
      schedulePoseReset(1350, activeTab === "contact" ? "victory" : "idle");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONSTANTS.email);
      setEmailCopied(true);
      setLiveStatus(content.ui.emailCopied);
      playCoinSfx(sfxEnabled);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // fallback silencioso
    }
  };

  const handleShareResume = async () => {
    const shareUrl = buildShareableUrl(mode, lang, activeTab);
    const shareTitle = `${PROFILE_CONSTANTS.shortName} — ${
      lang === "pt" ? "Currículo Interativo 16-Bits" : "16-Bit Interactive Resume"
    }`;
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: content.roleHeadline,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
      }
      setLinkShared(true);
      setLiveStatus(lang === "pt" ? "Link copiado!" : "Link copied!");
      playCoinSfx(sfxEnabled);
      window.setTimeout(() => setLinkShared(false), 2200);
    } catch {
      // usuario cancelou share nativo
    }
  };

  const handleCopyRecruiterPitch = async () => {
    const shareUrl = buildShareableUrl(mode, lang, "start");
    const pitch =
      lang === "pt"
        ? `${PROFILE_CONSTANTS.fullName}\n${content.roleHeadline}\n+4 anos em Suporte N1/N2, GLPI/ITSM, Active Directory, Windows Server e Gestão de Ativos | Pós em BI, Big Data & IA.\nCurrículo interativo: ${shareUrl}\nLinkedIn: ${PROFILE_CONSTANTS.linkedinUrl}\nWhatsApp: ${PROFILE_CONSTANTS.phoneDisplay} | E-mail: ${PROFILE_CONSTANTS.email}`
        : `${PROFILE_CONSTANTS.fullName}\n${content.roleHeadline}\n4+ years in L1/L2 IT Support, GLPI/ITSM, Active Directory, Windows Server & Asset Management | Postgrad in BI, Big Data & AI.\nInteractive Resume: ${shareUrl}\nLinkedIn: ${PROFILE_CONSTANTS.linkedinUrl}\nPhone: ${PROFILE_CONSTANTS.phoneIntl} | Email: ${PROFILE_CONSTANTS.email}`;
    try {
      await navigator.clipboard.writeText(pitch);
      setPitchCopied(true);
      setLiveStatus(
        lang === "pt"
          ? "Resumo para recrutador copiado!"
          : "Recruiter summary copied!"
      );
      playCoinSfx(sfxEnabled);
      window.setTimeout(() => setPitchCopied(false), 2400);
    } catch {
      // fallback silencioso
    }
  };

  // Gesto de swipe horizontal no celular para navegar entre fases
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    if (t) {
      touchStartRef.current = { x: t.clientX, y: t.clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const idx = TAB_ORDER.indexOf(activeTab);
    if (dx < 0 && idx < TAB_ORDER.length - 1) {
      handleSelectTab(TAB_ORDER[idx + 1]);
    } else if (dx > 0 && idx > 0) {
      handleSelectTab(TAB_ORDER[idx - 1]);
    }
  };

  // Filtro e cruzamento interativo de Skills -> Experiencias & Projetos
  const normalizedQuery = skillQuery.trim().toLowerCase();
  const filteredSkillGroups = useMemo(() => {
    if (!normalizedQuery) return content.skillGroups;
    return content.skillGroups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.toLowerCase().includes(normalizedQuery) ||
            g.title.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [content.skillGroups, normalizedQuery]);

  const skillEvidence = useMemo(() => {
    if (!selectedSkill) return null;
    const needle = selectedSkill.toLowerCase();
    const tokens = needle.split(/[\s/&()]+/).filter((w) => w.length >= 2);
    const matchText = (haystack: string) => {
      const h = haystack.toLowerCase();
      if (h.includes(needle)) return true;
      return tokens.some((tok) => h.includes(tok));
    };

    const matchedExp = content.experiences.filter((exp) =>
      matchText(
        `${exp.company} ${exp.role} ${exp.tags.join(" ")} ${exp.highlights.join(" ")}`
      )
    );
    const matchedProj = content.projects.filter((proj) =>
      matchText(
        `${proj.name} ${proj.tagline} ${proj.description} ${proj.stack.join(" ")}`
      )
    );
    return { matchedExp, matchedProj };
  }, [content.experiences, content.projects, selectedSkill]);

  const accentBadgeClass =
    mode === "mario"
      ? "bg-yellow-400/20 text-yellow-200 border-yellow-400/70"
      : mode === "zelda"
      ? "bg-amber-500/20 text-amber-200 border-amber-400/70"
      : "bg-violet-500/20 text-violet-200 border-violet-400/45";

  const pageTransitionVariants = {
    initial: (dir: 1 | -1) =>
      prefersReduced
        ? { opacity: 0 }
        : mode === "mario"
        ? { opacity: 0, x: dir * 46, y: 12 }
        : mode === "zelda"
        ? { opacity: 0, x: dir * 68 }
        : { opacity: 0, x: dir * 28 },
    animate: { opacity: 1, x: 0, y: 0 },
    exit: (dir: 1 | -1) =>
      prefersReduced
        ? { opacity: 0 }
        : mode === "mario"
        ? { opacity: 0, x: dir * -42, y: -6 }
        : mode === "zelda"
        ? { opacity: 0, x: dir * -64 }
        : { opacity: 0, x: dir * -24 },
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen transition-colors duration-300 ${
          mode === "mario"
            ? "theme-mario"
            : mode === "zelda"
            ? "theme-zelda"
            : "theme-hybrid"
        }`}
      >
        {/* Cenário animado de fundo específico para cada tema */}
        <RetroAtmosphereBackdrop mode={mode} paused={bgPaused} />

        {/* Anúncio acessível para leitores de tela */}
        <p role="status" aria-live="polite" className="sr-only">
          {liveStatus}
        </p>

        {/* === TOP HUD BAR (Seletor 3 Modos + PT/EN + SFX + Pause Cenário + PDF) === */}
        <header className="no-print sticky top-0 z-50 backdrop-blur-2xl bg-[#070912]/80 border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            {/* Identidade + HUD de Pontos/Corações */}
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-end justify-center overflow-hidden border ${
                  mode === "mario"
                    ? "bg-blue-950 border-yellow-400/80"
                    : mode === "zelda"
                    ? "bg-emerald-950 border-amber-400/80"
                    : "bg-[#12162A] border-violet-400/40 shadow-[0_0_16px_-4px_rgba(139,92,246,0.55)]"
                }`}
              >
                <MatheusPixelAvatar pose="idle" mode={mode} size={36} />
              </div>
              <div>
                <p className="font-pixel text-[10px] sm:text-xs text-white tracking-wider">
                  MATHEUS.DEV
                </p>
                <div className="flex items-center gap-2 mt-1">
                  {mode === "mario" ? (
                    <span className="inline-flex items-center gap-1 font-pixel-tag text-[11px] text-yellow-300">
                      <PixelCoinSvg className="w-3.5 h-3.5" />
                      ×{String(coins).padStart(2, "0")}
                    </span>
                  ) : mode === "zelda" ? (
                    <span
                      className="inline-flex items-center gap-0.5"
                      aria-label="Vitalidade máxima"
                    >
                      {[0, 1, 2, 3, 4].map((h) => (
                        <PixelHeartSvg key={h} className="w-3.5 h-3.5" />
                      ))}
                      <span className="ml-1.5 inline-flex items-center gap-1 font-pixel-tag text-[11px] text-emerald-300">
                        <PixelRupeeSvg className="w-3 h-3.5" />
                        {coins}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-cyan-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pixel-twinkle" />
                      LVL 04+ • ITSM & INFRA
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Controles do HUD */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Seletor dos 3 Modos Moldáveis */}
              <div
                role="group"
                aria-label={content.ui.themeLabel}
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111527]/95 border border-white/10"
              >
                {THEME_OPTIONS.map((opt) => {
                  const active = mode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setMode(opt.id);
                        playStageSfx(opt.id, sfxEnabled);
                      }}
                      aria-pressed={active}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        active
                          ? opt.id === "mario"
                            ? "bg-red-600 text-yellow-200 border border-yellow-300 shadow-[0_2px_0_#7f1d1d]"
                            : opt.id === "zelda"
                            ? "bg-emerald-700 text-amber-200 border border-amber-400"
                            : "bg-gradient-to-r from-violet-600 to-cyan-600 text-white border border-white/25"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <span className="hidden sm:inline">{opt.label}</span>
                      <span className="sm:hidden">{opt.short}</span>
                    </button>
                  );
                })}
              </div>

              {/* Idioma PT / EN */}
              <div
                role="group"
                aria-label="Idioma / Language"
                className="inline-flex items-center p-1 rounded-xl bg-[#111527]/95 border border-white/10 text-[11px] font-mono-tech font-bold"
              >
                <button
                  type="button"
                  onClick={() => setLang("pt")}
                  aria-pressed={lang === "pt"}
                  className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                    lang === "pt"
                      ? "bg-white/15 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  PT
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                    lang === "en"
                      ? "bg-white/15 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Áudio 8-Bits Opt-in */}
              <button
                type="button"
                onClick={() => {
                  const next = !sfxEnabled;
                  setSfxEnabled(next);
                  if (next) playCoinSfx(true);
                }}
                title={
                  sfxEnabled
                    ? "Desativar efeitos 8-Bits"
                    : "Ativar efeitos sonoros 8-Bits"
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-mono-tech font-bold transition-colors cursor-pointer ${
                  sfxEnabled
                    ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-200"
                    : "bg-[#111527]/95 border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {sfxEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span className="hidden lg:inline">
                  {sfxEnabled ? content.ui.sfxOn : content.ui.sfxOff}
                </span>
              </button>

              {/* Pausar/Retomar cenário animado (WCAG 2.2.2) */}
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setBgPaused((p) => !p)}
                  title={
                    bgPaused
                      ? "Retomar animações de fundo"
                      : "Pausar animações de fundo"
                  }
                  aria-label={
                    bgPaused
                      ? "Retomar animações de fundo"
                      : "Pausar animações de fundo"
                  }
                  className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#111527]/95 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  {bgPaused ? (
                    <Play className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                  )}
                </button>
              )}

              {/* Compartilhar / Copiar Link Direto */}
              <button
                type="button"
                onClick={handleShareResume}
                title={
                  lang === "pt"
                    ? "Compartilhar link direto (modo + idioma + aba)"
                    : "Share direct link (theme + language + tab)"
                }
                aria-label={
                  lang === "pt" ? "Compartilhar currículo" : "Share resume"
                }
                className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#111527]/95 border border-white/10 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {linkShared ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {/* Download Direto do PDF Oficial (PT ou EN) */}
              <a
                href={officialPdfHref}
                download={officialPdfName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors shadow-sm"
                title={
                  lang === "pt"
                    ? "Baixar currículo oficial em PDF (PT-BR)"
                    : "Download official PDF resume (EN)"
                }
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PDF</span>
              </a>

              {/* Imprimir / Salvar Folha A4 */}
              <button
                type="button"
                onClick={() => window.print()}
                title={content.ui.downloadPdf}
                aria-label={content.ui.downloadPdf}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white text-slate-950 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {lang === "pt" ? "Imprimir" : "Print"}
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* === CONTEÚDO INTERATIVO 16-BITS (com Swipe Mobile) === */}
        <main
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative z-10 no-print max-w-5xl mx-auto px-4 py-6 pb-16"
        >
          {/* Trilho animado com o personagem Matheus 16-Bits + Abas */}
          <StageTrackRail
            activeTab={activeTab}
            mode={mode}
            content={content}
            facing={facing}
            avatarPose={avatarPose}
            travelDurationSec={travelDurationSec}
            onSelectTab={handleSelectTab}
            onBonusCoin={() => {
              setCoins((c) => c + 10);
              playCoinSfx(sfxEnabled);
            }}
          />

          {/* Palco com Transição Direcional Animada entre Abas */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={`${activeTab}-${mode}`}
              custom={direction}
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={
                prefersReduced
                  ? { duration: 0.12 }
                  : mode === "mario"
                  ? { type: "spring", stiffness: 310, damping: 25 }
                  : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
              }
              className="space-y-6"
            >
              {/* === ABA 1: INÍCIO / HERO === */}
              {activeTab === "start" && (
                <>
                  <RetroSpotlightPanel mode={mode} className="p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-7">
                      {/* Diorama Interativo do Personagem 16-Bits */}
                      <div className="flex flex-col items-center flex-shrink-0 w-full max-w-[230px]">
                        {/* Balão de fala com spring pop */}
                        <motion.div
                          key={speechIdx}
                          initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.94 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 420, damping: 24 }}
                          className={`relative mb-3 px-3.5 py-2 rounded-xl border text-[11px] font-mono-tech text-center shadow-lg ${
                            mode === "mario"
                              ? "bg-slate-950/95 border-yellow-400/80 text-yellow-200"
                              : mode === "zelda"
                              ? "bg-emerald-950/95 border-amber-400/80 text-amber-100"
                              : "bg-[#0D1020]/95 border-cyan-400/45 text-cyan-100"
                          }`}
                        >
                          {content.avatarSpeech[speechIdx]}
                        </motion.div>

                        {/* Pedestal / Diorama do Personagem */}
                        <button
                          type="button"
                          onClick={handleAvatarInteract}
                          className={`group relative w-full rounded-2xl pt-5 pb-3 px-4 flex flex-col items-center overflow-hidden border-2 transition-all cursor-pointer active:scale-[0.98] ${
                            mode === "mario"
                              ? "bg-gradient-to-b from-sky-800/75 via-blue-950/85 to-slate-950 border-yellow-400/75 hover:border-yellow-300"
                              : mode === "zelda"
                              ? "bg-gradient-to-b from-emerald-800/50 via-emerald-950/85 to-teal-950 border-amber-400/75 hover:border-amber-300"
                              : "bg-gradient-to-b from-violet-950/55 via-[#0F1326] to-[#080A14] border-white/15 hover:border-cyan-400/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                          }`}
                          title={content.ui.clickAvatarHint}
                        >
                          {/* Aura luminosa atrás do sprite */}
                          <div
                            aria-hidden="true"
                            className={`absolute top-6 w-28 h-28 rounded-full blur-2xl opacity-35 pointer-events-none ${
                              mode === "mario"
                                ? "bg-yellow-400"
                                : mode === "zelda"
                                ? "bg-emerald-400"
                                : "bg-violet-500"
                            }`}
                          />

                          <MatheusPixelAvatar
                            pose={avatarPose}
                            facing={facing}
                            mode={mode}
                            size={132}
                            showDust
                          />

                          {/* Base tematica do pedestal */}
                          {mode === "mario" ? (
                            <div className="mt-1 flex items-end justify-center gap-3 w-full">
                              <PixelPipeSvg className="w-7 h-5 opacity-90" />
                              <span className="font-pixel text-[8px] text-yellow-300 mb-1">
                                P1 • MATHEUS
                              </span>
                            </div>
                          ) : mode === "zelda" ? (
                            <div className="mt-2 flex items-center gap-2 text-amber-300">
                              <PixelTriforceSvg className="w-4 h-4" />
                              <span className="font-pixel text-[8px]">
                                HERO OF ITSM
                              </span>
                            </div>
                          ) : (
                            <div className="mt-2 w-full">
                              <div className="h-1 w-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 opacity-80" />
                              <div className="flex items-center justify-between text-[9px] font-mono-tech text-slate-300 mt-1.5">
                                <span>HP 100/100</span>
                                <span className="text-cyan-300">SLA 99%</span>
                              </div>
                            </div>
                          )}
                        </button>

                        {/* Barra interativa de emotes do personagem */}
                        <div className="mt-2.5 flex items-center justify-center gap-1.5 w-full">
                          <button
                            type="button"
                            onClick={() => handleEmote("wave")}
                            className="flex-1 px-2 py-1 rounded-lg bg-slate-950/75 hover:bg-slate-800 border border-white/12 text-[10px] font-mono-tech text-slate-200 transition-colors cursor-pointer active:scale-95"
                          >
                            {lang === "pt" ? "Acenar" : "Wave"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEmote("jump")}
                            className="flex-1 px-2 py-1 rounded-lg bg-slate-950/75 hover:bg-slate-800 border border-white/12 text-[10px] font-mono-tech text-slate-200 transition-colors cursor-pointer active:scale-95"
                          >
                            {lang === "pt" ? "Pular" : "Jump"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEmote("victory")}
                            className="flex-1 px-2 py-1 rounded-lg bg-slate-950/75 hover:bg-slate-800 border border-white/12 text-[10px] font-mono-tech text-amber-200 transition-colors cursor-pointer active:scale-95"
                          >
                            {lang === "pt" ? "Vitória" : "Win"}
                          </button>
                        </div>

                        {/* Mini Radar de Poder Técnico */}
                        <div className="mt-2.5 w-full rounded-xl bg-slate-950/65 border border-white/10 p-2.5 space-y-1.5">
                          {[
                            { label: "ITSM / GLPI", pct: 94 },
                            { label: "INFRA / AD", pct: 88 },
                            { label: "HARDWARE", pct: 95 },
                            { label: "BI & DADOS", pct: 78 },
                          ].map((stat) => (
                            <div key={stat.label}>
                              <div className="flex justify-between text-[9px] font-mono-tech text-slate-300 mb-0.5">
                                <span>{stat.label}</span>
                                <span className="text-cyan-300">{stat.pct}</span>
                              </div>
                              <div className="h-1.5 rounded-sm bg-slate-900 overflow-hidden">
                                <div
                                  className={`h-full pixel-xp-segments ${
                                    mode === "mario"
                                      ? "bg-yellow-400"
                                      : mode === "zelda"
                                      ? "bg-emerald-400"
                                      : "bg-gradient-to-r from-violet-500 to-cyan-400"
                                  }`}
                                  style={{ width: `${stat.pct}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Dados Principais & CTAs */}
                      <div className="flex-1 text-center md:text-left space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-pixel-tag uppercase tracking-wider bg-emerald-500/15 border-emerald-400/45 text-emerald-300">
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                          {content.badgeStatus}
                        </div>

                        <div>
                          <h1 className="text-2xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
                            {PROFILE_CONSTANTS.fullName}
                          </h1>
                          <p className="text-sm sm:text-base font-semibold text-cyan-200/95 mt-1.5">
                            {content.roleHeadline}
                          </p>
                          <p className="inline-flex items-center gap-1.5 text-xs text-slate-300 mt-2">
                            <MapPin className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                            {locationText}
                          </p>
                        </div>

                        <div className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
                          {content.summaryParagraphs.map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-2">
                          <a
                            href={`https://wa.me/${PROFILE_CONSTANTS.whatsappDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 border border-emerald-300/30 text-white text-xs font-bold transition-all active:scale-[0.98] shadow-[0_6px_18px_-4px_rgba(16,185,129,0.55)]"
                          >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            {content.ui.openWhatsapp}
                          </a>
                          <a
                            href={PROFILE_CONSTANTS.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 border border-sky-300/30 text-white text-xs font-bold transition-all active:scale-[0.98]"
                          >
                            <Linkedin className="w-4 h-4" aria-hidden="true" />
                            LinkedIn
                          </a>
                          <a
                            href={PROFILE_CONSTANTS.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-white/15 text-white text-xs font-bold transition-all active:scale-[0.98]"
                          >
                            <Github className="w-4 h-4" aria-hidden="true" />
                            GitHub
                          </a>
                          <button
                            type="button"
                            onClick={() => handleSelectTab("experience")}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 border border-white/25 text-white text-xs font-bold transition-all cursor-pointer active:scale-[0.98] shadow-[0_6px_20px_-4px_rgba(139,92,246,0.6)]"
                          >
                            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                            {lang === "pt" ? "Explorar Fases →" : "Start Quest →"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </RetroSpotlightPanel>

                  {/* 4 Cards de Status / RPG Stats */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {content.quickStats.map((st, idx) => (
                      <motion.div
                        key={st.label}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.25 }}
                      >
                        <RetroSpotlightPanel
                          mode={mode}
                          interactive
                          className="p-4 text-center md:text-left h-full"
                        >
                          <p className="text-[10px] font-pixel-tag uppercase text-slate-400">
                            {st.label}
                          </p>
                          <p className="text-xl sm:text-2xl font-black font-mono-tech text-white mt-1">
                            {st.value}
                          </p>
                          <p className="text-xs text-cyan-200/80 mt-0.5">{st.sub}</p>
                        </RetroSpotlightPanel>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* === ABA 2: EXPERIÊNCIA (TIMELINE QUEST LOG) === */}
              {activeTab === "experience" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                      <Briefcase className="w-5 h-5 text-cyan-400" aria-hidden="true" />
                      {lang === "pt"
                        ? "Jornada Profissional (Quest Log)"
                        : "Professional Experience (Quest Log)"}
                    </h2>
                    <span
                      className={`px-3 py-1 rounded-full border text-[11px] font-pixel-tag ${accentBadgeClass}`}
                    >
                      4 {lang === "pt" ? "EMPRESAS" : "COMPANIES"} • +4{" "}
                      {lang === "pt" ? "ANOS" : "YRS"}
                    </span>
                  </div>

                  {/* Linha do tempo vertical conectada */}
                  <div className="relative pl-5 sm:pl-7 space-y-4 before:content-[''] before:absolute before:left-2 sm:before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-emerald-400 before:via-violet-500/70 before:to-slate-700/40">
                    {content.experiences.map((exp, idx) => (
                      <motion.div
                        key={exp.id}
                        initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.07, duration: 0.28 }}
                        className="relative"
                      >
                        {/* Nó marcador da timeline */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[19px] sm:-left-[23px] top-6 w-3.5 h-3.5 rounded-sm border-2 ${
                            exp.current
                              ? "bg-emerald-400 border-white shadow-[0_0_12px_rgba(16,185,129,0.9)]"
                              : "bg-amber-400 border-slate-950"
                          }`}
                        />

                        <RetroSpotlightPanel
                          mode={mode}
                          interactive
                          className="p-5 sm:p-6 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span
                                  className={`text-[10px] font-pixel-tag px-2 py-0.5 rounded border ${
                                    exp.current
                                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/55"
                                      : accentBadgeClass
                                  }`}
                                >
                                  {mode === "mario"
                                    ? `STAGE ${content.experiences.length - idx}`
                                    : exp.worldTag}
                                </span>
                                <span className="text-[11px] font-mono-tech text-amber-300 font-bold">
                                  {exp.xpGain}
                                </span>
                              </div>
                              <h3 className="text-lg font-black text-white">
                                {exp.company}
                              </h3>
                              <p className="text-sm font-semibold text-cyan-300">
                                {exp.role}
                              </p>
                            </div>
                            <span className="text-xs font-mono-tech text-slate-200 bg-slate-950/75 px-3 py-1.5 rounded-lg border border-white/10 self-start">
                              {exp.period}
                            </span>
                          </div>

                          <ul className="space-y-2 text-sm text-slate-200">
                            {exp.highlights.map((item, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="text-amber-400 font-pixel text-[9px] mt-1.5 flex-shrink-0">
                                  ▸
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-lg bg-slate-950/80 border border-white/10 text-[11px] font-mono-tech text-slate-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </RetroSpotlightPanel>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* === ABA 3: SKILLS (INVENTORY + BUSCA + CRUZAMENTO INTERATIVO) === */}
              {activeTab === "skills" && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                      <Swords className="w-5 h-5 text-amber-400" aria-hidden="true" />
                      {lang === "pt"
                        ? "Inventário de Skills & Árvore Técnica"
                        : "Technical Skills & Inventory"}
                    </h2>

                    {/* Busca rapida de skills */}
                    <div className="relative w-full sm:w-64">
                      <Search
                        className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={skillQuery}
                        onChange={(e) => setSkillQuery(e.target.value)}
                        placeholder={
                          lang === "pt"
                            ? "Filtrar skill (ex: GLPI, AD, SQL)..."
                            : "Filter skill (e.g. GLPI, AD, SQL)..."
                        }
                        aria-label={
                          lang === "pt" ? "Filtrar competências" : "Filter skills"
                        }
                        className="w-full bg-slate-950/85 border border-white/15 rounded-xl pl-8 pr-8 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
                      />
                      {skillQuery && (
                        <button
                          type="button"
                          onClick={() => setSkillQuery("")}
                          aria-label={lang === "pt" ? "Limpar filtro" : "Clear filter"}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Painel de evidencias quando o recrutador clica em uma skill */}
                  {selectedSkill && skillEvidence && (
                    <RetroSpotlightPanel
                      mode={mode}
                      className="p-4 border-cyan-400/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <p className="text-xs font-pixel-tag text-cyan-300">
                            {lang === "pt"
                              ? `ONDE APLIQUEI "${selectedSkill.toUpperCase()}":`
                              : `WHERE I APPLIED "${selectedSkill.toUpperCase()}":`}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {skillEvidence.matchedExp.map((exp) => (
                              <button
                                key={exp.id}
                                type="button"
                                onClick={() => handleSelectTab("experience")}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-xs font-semibold text-emerald-100 cursor-pointer transition-colors"
                              >
                                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{exp.company}</span>
                              </button>
                            ))}
                            {skillEvidence.matchedProj.map((proj) => (
                              <button
                                key={proj.id}
                                type="button"
                                onClick={() => handleSelectTab("projects")}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-500/20 hover:bg-violet-500/35 border border-violet-400/45 text-xs font-semibold text-violet-100 cursor-pointer transition-colors"
                              >
                                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{proj.name}</span>
                              </button>
                            ))}
                            {skillEvidence.matchedExp.length === 0 &&
                              skillEvidence.matchedProj.length === 0 && (
                                <span className="text-xs text-slate-300">
                                  {lang === "pt"
                                    ? "Competência ativa no dia a dia de operações, infraestrutura e estudos."
                                    : "Active core skill applied across daily IT operations and continuous study."}
                                </span>
                              )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(null)}
                          aria-label={lang === "pt" ? "Fechar destaque" : "Close highlight"}
                          className="p-1 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </RetroSpotlightPanel>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredSkillGroups.map((group, idx) => (
                      <motion.div
                        key={group.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.25 }}
                      >
                        <RetroSpotlightPanel
                          mode={mode}
                          interactive
                          className="p-5 space-y-3 h-full"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-white uppercase tracking-wide">
                              {group.title}
                            </h3>
                            <span className="text-xs font-mono-tech font-bold text-amber-300">
                              LVL {group.level}
                            </span>
                          </div>

                          {/* Barra de XP 16-Bits Segmentada */}
                          <div className="relative h-3.5 rounded-md bg-slate-950/90 border border-white/15 overflow-hidden p-0.5">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: group.level / 100 }}
                              transition={
                                prefersReduced
                                  ? { duration: 0.01 }
                                  : {
                                      duration: 0.72,
                                      delay: idx * 0.06,
                                      ease: [0.16, 1, 0.3, 1],
                                    }
                              }
                              style={{ transformOrigin: "left" }}
                              className={`relative h-full rounded-sm pixel-xp-segments ${
                                mode === "mario"
                                  ? "bg-gradient-to-r from-amber-500 via-yellow-400 to-yellow-200"
                                  : mode === "zelda"
                                  ? "bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-200"
                                  : "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
                              }`}
                            />
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {group.items.map((skill) => {
                              const isPicked = selectedSkill === skill;
                              return (
                                <button
                                  key={skill}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSkill(isPicked ? null : skill);
                                    playCoinSfx(sfxEnabled);
                                  }}
                                  aria-pressed={isPicked}
                                  className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                    isPicked
                                      ? "bg-cyan-500/25 border-cyan-300 text-white shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                                      : "bg-slate-950/80 border-white/10 hover:border-cyan-400/50 text-slate-100"
                                  }`}
                                >
                                  {skill}
                                </button>
                              );
                            })}
                          </div>
                        </RetroSpotlightPanel>
                      </motion.div>
                    ))}
                  </div>

                  {/* Soft Skills & Idiomas */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <RetroSpotlightPanel
                      mode={mode}
                      className="p-5 lg:col-span-2 space-y-3"
                    >
                      <h3 className="text-sm font-black text-white uppercase tracking-wide flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        {content.ui.softSkillsTitle}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {content.softSkills.map((soft) => (
                          <span
                            key={soft}
                            className={`px-3 py-1 rounded-xl border text-xs font-semibold ${accentBadgeClass}`}
                          >
                            {soft}
                          </span>
                        ))}
                      </div>
                    </RetroSpotlightPanel>

                    <RetroSpotlightPanel mode={mode} className="p-5 space-y-3">
                      <h3 className="text-sm font-black text-white uppercase tracking-wide">
                        {content.ui.languagesTitle}
                      </h3>
                      <div className="space-y-3">
                        {content.languages.map((l) => (
                          <div key={l.name}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-bold text-white">{l.name}</span>
                              <span className="text-slate-300 font-mono-tech">
                                {l.level}
                              </span>
                            </div>
                            <div className="h-2.5 rounded bg-slate-950 border border-white/10 overflow-hidden p-0.5">
                              <div
                                className="h-full rounded-sm bg-gradient-to-r from-emerald-500 to-cyan-400 pixel-xp-segments"
                                style={{ width: `${l.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </RetroSpotlightPanel>
                  </div>

                  {/* ATS Keywords */}
                  <RetroSpotlightPanel mode={mode} className="p-5 space-y-2.5">
                    <h3 className="text-xs font-pixel-tag uppercase text-slate-300">
                      {content.ui.atsTitle}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {content.atsKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="px-2 py-0.5 rounded bg-slate-950/75 border border-white/10 text-[11px] font-mono-tech text-slate-300"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </RetroSpotlightPanel>
                </div>
              )}

              {/* === ABA 4: FORMAÇÃO (ACADEMY) === */}
              {activeTab === "education" && (
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                    <GraduationCap className="w-5 h-5 text-violet-400" aria-hidden="true" />
                    {lang === "pt" ? "Formação Acadêmica" : "Academic Education"}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.education.map((edu, idx) => (
                      <motion.div
                        key={edu.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08, duration: 0.25 }}
                      >
                        <RetroSpotlightPanel
                          mode={mode}
                          interactive
                          className="p-6 flex flex-col justify-between gap-5 h-full"
                        >
                          <div className="space-y-2.5">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-md border text-[10px] font-pixel-tag ${
                                edu.inProgress
                                  ? "bg-amber-500/20 text-amber-200 border-amber-400/60"
                                  : "bg-emerald-500/20 text-emerald-200 border-emerald-400/60"
                              }`}
                            >
                              {edu.inProgress ? "ACTIVE QUEST • XP+" : "CLEARED ★"}
                            </span>
                            <h3 className="text-lg font-black text-white leading-snug">
                              {edu.degree}
                            </h3>
                            <p className="text-sm font-semibold text-cyan-300">
                              {edu.institution}
                            </p>
                            <p className="text-xs font-mono-tech text-slate-300">
                              {edu.status}
                            </p>
                          </div>

                          <div>
                            <div className="flex justify-between text-[11px] font-mono-tech text-slate-300 mb-1.5">
                              <span>PROGRESS</span>
                              <span>{edu.progressPct}%</span>
                            </div>
                            <div className="h-3.5 rounded-md bg-slate-950 border border-white/15 p-0.5 overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: edu.progressPct / 100 }}
                                transition={
                                  prefersReduced
                                    ? { duration: 0.01 }
                                    : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
                                }
                                style={{ transformOrigin: "left" }}
                                className={`h-full rounded-sm pixel-xp-segments ${
                                  edu.inProgress
                                    ? "bg-gradient-to-r from-amber-500 to-yellow-300"
                                    : "bg-gradient-to-r from-emerald-500 to-cyan-400"
                                }`}
                              />
                            </div>
                          </div>
                        </RetroSpotlightPanel>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* === ABA 5: PROJETOS (TREASURE ROOM) === */}
              {activeTab === "projects" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                      <PixelChestSvg className="w-6 h-6" />
                      {lang === "pt"
                        ? "Projetos & Sistemas Desenvolvidos"
                        : "Featured Engineering Projects"}
                    </h2>
                    <a
                      href={PROFILE_CONSTANTS.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      github.com/matheusxdbr12
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.projects.map((proj, idx) => (
                      <motion.div
                        key={proj.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.26 }}
                      >
                        <RetroSpotlightPanel
                          mode={mode}
                          interactive
                          className="p-5 sm:p-6 flex flex-col justify-between gap-4 h-full"
                        >
                          <div className="space-y-3">
                            <ProjectPixelBanner projectId={proj.id} mode={mode} />

                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-pixel-tag px-2.5 py-0.5 rounded border ${
                                  proj.rarity === "LEGENDARY"
                                    ? "bg-amber-500/20 text-amber-200 border-amber-400/65 shadow-[0_0_12px_-2px_rgba(251,191,36,0.5)]"
                                    : proj.rarity === "EPIC"
                                    ? "bg-violet-500/20 text-violet-200 border-violet-400/55"
                                    : "bg-sky-500/20 text-sky-200 border-sky-400/55"
                                }`}
                              >
                                ★ {proj.rarity}
                              </span>
                              <PixelChestSvg className="w-5 h-5 opacity-95" />
                            </div>

                            <h3 className="text-lg font-black text-white">
                              {proj.name}
                            </h3>
                            <p className="text-xs font-semibold text-cyan-300">
                              {proj.tagline}
                            </p>
                            <p className="text-sm text-slate-200 leading-relaxed">
                              {proj.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                            {proj.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 rounded-lg bg-slate-950/85 border border-white/10 text-[11px] font-mono-tech text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </RetroSpotlightPanel>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* === ABA 6: CONTATO (SAVE POINT) === */}
              {activeTab === "contact" && (
                <RetroSpotlightPanel mode={mode} className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row items-center gap-7">
                    <div className="relative p-5 rounded-2xl bg-slate-950/80 border-2 border-white/15 flex flex-col items-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-4 rounded-full bg-emerald-400/25 blur-2xl pointer-events-none"
                      />
                      <div className="relative z-10 flex items-end gap-2">
                        <MatheusPixelAvatar
                          pose="victory"
                          mode={mode}
                          size={122}
                        />
                        <SaveCrystalSvg mode={mode} className="w-9 h-11 mb-1" />
                      </div>
                      <span className="mt-2 font-pixel text-[8px] text-emerald-300">
                        SAVE POINT ★ RECIFE/PE
                      </span>
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-4">
                      <div>
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded border text-[10px] font-pixel-tag mb-2 ${accentBadgeClass}`}
                        >
                          GAME SAVED ★
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">
                          {content.ui.contactTitle}
                        </h2>
                        <p className="text-sm text-slate-200 mt-1">
                          {content.ui.contactSubtitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a
                          href={`https://wa.me/${PROFILE_CONSTANTS.whatsappDigits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-400/45 text-emerald-100 transition-all active:scale-[0.98]"
                        >
                          <Phone className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                          <div className="text-left">
                            <p className="text-[10px] font-pixel-tag text-emerald-300">
                              WHATSAPP
                            </p>
                            <p className="text-sm font-mono-tech font-bold">
                              {PROFILE_CONSTANTS.phoneDisplay}
                            </p>
                          </div>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-violet-600/20 hover:bg-violet-600/35 border border-violet-400/45 text-violet-100 transition-all cursor-pointer active:scale-[0.98]"
                        >
                          {emailCopied ? (
                            <Check className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Mail className="w-5 h-5 text-violet-300" aria-hidden="true" />
                          )}
                          <div className="text-left min-w-0">
                            <p className="text-[10px] font-pixel-tag text-violet-300">
                              {emailCopied
                                ? content.ui.emailCopied
                                : content.ui.copyEmail}
                            </p>
                            <p className="text-xs font-mono-tech font-bold truncate">
                              {PROFILE_CONSTANTS.email}
                            </p>
                          </div>
                          <Copy className="w-4 h-4 ml-auto opacity-70" aria-hidden="true" />
                        </button>

                        <a
                          href={PROFILE_CONSTANTS.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-sky-600/20 hover:bg-sky-600/35 border border-sky-400/45 text-sky-100 transition-all active:scale-[0.98]"
                        >
                          <Linkedin className="w-5 h-5 text-sky-400" aria-hidden="true" />
                          <div className="text-left">
                            <p className="text-[10px] font-pixel-tag text-sky-300">
                              LINKEDIN
                            </p>
                            <p className="text-xs font-bold">
                              {content.ui.openLinkedin}
                            </p>
                          </div>
                        </a>

                        <a
                          href={PROFILE_CONSTANTS.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-slate-800/75 hover:bg-slate-700/85 border border-white/15 text-slate-100 transition-all active:scale-[0.98]"
                        >
                          <Github className="w-5 h-5 text-white" aria-hidden="true" />
                          <div className="text-left">
                            <p className="text-[10px] font-pixel-tag text-slate-300">
                              GITHUB
                            </p>
                            <p className="text-xs font-bold">
                              {content.ui.openGithub}
                            </p>
                          </div>
                        </a>

                        <a
                          href={officialPdfHref}
                          download={officialPdfName}
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/45 text-amber-100 transition-all active:scale-[0.98]"
                        >
                          <Download className="w-5 h-5 text-amber-300" aria-hidden="true" />
                          <div className="text-left">
                            <p className="text-[10px] font-pixel-tag text-amber-300">
                              {lang === "pt" ? "PDF OFICIAL" : "OFFICIAL PDF"}
                            </p>
                            <p className="text-xs font-bold">
                              {lang === "pt"
                                ? "Baixar Currículo (PT-BR)"
                                : "Download Resume (EN)"}
                            </p>
                          </div>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyRecruiterPitch}
                          className="flex items-center justify-center sm:justify-start gap-3 p-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/45 text-cyan-100 transition-all cursor-pointer active:scale-[0.98]"
                        >
                          {pitchCopied ? (
                            <Check className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <FileText className="w-5 h-5 text-cyan-300" aria-hidden="true" />
                          )}
                          <div className="text-left">
                            <p className="text-[10px] font-pixel-tag text-cyan-300">
                              {pitchCopied
                                ? lang === "pt"
                                  ? "COPIADO!"
                                  : "COPIED!"
                                : "PITCH 1-CLIQUE"}
                            </p>
                            <p className="text-xs font-bold">
                              {lang === "pt"
                                ? "Copiar Resumo p/ Recrutador"
                                : "Copy Recruiter Summary"}
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </RetroSpotlightPanel>
              )}
            </motion.section>
          </AnimatePresence>

          {/* Rodapé discreto com atalhos de teclado e acesso rápido */}
          <footer className="mt-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
            <p className="font-mono-tech">
              © 2026 <strong className="text-slate-200">{PROFILE_CONSTANTS.shortName}</strong> • {locationText}
            </p>
            <div className="flex items-center gap-2 font-mono-tech">
              <span className="px-2 py-0.5 rounded bg-slate-950/80 border border-white/10 text-[10px]">
                ← → / 1–6
              </span>
              <span className="text-slate-500">•</span>
              <span className="font-pixel-tag text-[10px] text-cyan-300/90">
                16-BIT EDITION v2.1
              </span>
            </div>
          </footer>
        </main>

        {/* === VERSÃO DE IMPRESSÃO A4 LIMPA PARA RECRUTADORES / ATS === */}
        <PrintableResume lang={lang} content={content} />
      </div>
    </MotionConfig>
  );
}
