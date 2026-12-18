import type { ThemeMode } from "../data/resumeData";

/**
 * Banners mini-diorama em pixel-art 16-Bits sob medida para cada projeto real do Matheus.
 * 0 KB de imagens externas, shape-rendering="crispEdges" (nitidez infinita).
 */
export function ProjectPixelBanner({
  projectId,
  mode,
}: {
  projectId: string;
  mode: ThemeMode;
}) {
  const accent =
    mode === "mario" ? "#FACC15" : mode === "zelda" ? "#34D399" : "#22D3EE";

  switch (projectId) {
    case "optimize-os":
      return (
        <svg
          viewBox="0 0 120 44"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="w-full h-24 rounded-lg border border-white/10 bg-[#0A0D1C]"
        >
          {/* Fundo bancada tecnica */}
          <rect x="0" y="0" width="120" height="44" fill="#0B0F1F" />
          <rect x="0" y="34" width="120" height="10" fill="#161C33" />
          <rect x="0" y="34" width="120" height="1" fill="#8B5CF6" opacity="0.65" />
          {/* Monitor osciloscopio / Kanban */}
          <rect x="14" y="8" width="38" height="22" fill="#1E293B" />
          <rect x="16" y="10" width="34" height="18" fill="#090D18" />
          {/* 3 colunas Kanban pixel */}
          <rect x="18" y="12" width="9" height="14" fill="#172038" />
          <rect x="29" y="12" width="9" height="14" fill="#172038" />
          <rect x="40" y="12" width="8" height="14" fill="#172038" />
          <rect x="19" y="14" width="7" height="3" fill="#38BDF8" />
          <rect x="19" y="19" width="7" height="3" fill="#8B5CF6" />
          <rect x="30" y="14" width="7" height="3" fill="#A855F7" />
          <rect x="30" y="19" width="7" height="3" fill="#F59E0B" />
          <rect x="41" y="14" width="6" height="3" fill="#10B981" />
          <rect x="30" y="30" width="6" height="4" fill="#334155" />
          <rect x="25" y="33" width="16" height="2" fill="#475569" />
          {/* Chip placa-mae + QR etiqueta */}
          <rect x="64" y="12" width="22" height="18" fill="#1E1B4B" />
          <rect x="66" y="14" width="18" height="14" fill="#312E81" />
          <rect x="70" y="17" width="10" height="8" fill="#8B5CF6" />
          <rect x="73" y="19" width="4" height="4" fill={accent} />
          {/* Pinos do chip */}
          <rect x="62" y="15" width="2" height="2" fill="#94A3B8" />
          <rect x="62" y="20" width="2" height="2" fill="#94A3B8" />
          <rect x="62" y="25" width="2" height="2" fill="#94A3B8" />
          <rect x="86" y="15" width="2" height="2" fill="#94A3B8" />
          <rect x="86" y="20" width="2" height="2" fill="#94A3B8" />
          <rect x="86" y="25" width="2" height="2" fill="#94A3B8" />
          {/* Etiqueta QR Code */}
          <rect x="94" y="14" width="14" height="16" fill="#F8FAFC" />
          <rect x="96" y="16" width="4" height="4" fill="#0F172A" />
          <rect x="102" y="16" width="4" height="4" fill="#0F172A" />
          <rect x="96" y="22" width="4" height="4" fill="#0F172A" />
          <rect x="102" y="22" width="2" height="2" fill="#0F172A" />
          <rect x="104" y="24" width="2" height="2" fill="#0F172A" />
          <rect x="96" y="27" width="10" height="1" fill="#8B5CF6" />
        </svg>
      );

    case "banco-do-norte":
      return (
        <svg
          viewBox="0 0 120 44"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="w-full h-24 rounded-lg border border-white/10 bg-[#08131A]"
        >
          <rect x="0" y="0" width="120" height="44" fill="#07131A" />
          <rect x="0" y="34" width="120" height="10" fill="#0F2430" />
          <rect x="0" y="34" width="120" height="1" fill="#10B981" opacity="0.7" />
          {/* Cofre / Escudo PIN */}
          <rect x="16" y="10" width="24" height="24" fill="#1E293B" />
          <rect x="18" y="12" width="20" height="20" fill="#0F172A" />
          <rect x="24" y="16" width="8" height="8" fill="#10B981" />
          <rect x="26" y="18" width="4" height="4" fill="#064E3B" />
          <rect x="27" y="19" width="2" height="2" fill="#FACC15" />
          <rect x="20" y="27" width="16" height="2" fill="#334155" />
          {/* Grafico barras de saude financeira */}
          <rect x="52" y="26" width="6" height="8" fill="#38BDF8" />
          <rect x="61" y="21" width="6" height="13" fill="#22D3EE" />
          <rect x="70" y="16" width="6" height="18" fill="#34D399" />
          <rect x="79" y="11" width="6" height="23" fill="#10B981" />
          <rect x="79" y="11" width="6" height="2" fill="#A7F3D0" />
          {/* Pilha de moedas pixel */}
          <rect x="94" y="26" width="12" height="3" fill="#D97706" />
          <rect x="94" y="24" width="12" height="2" fill="#FACC15" />
          <rect x="94" y="20" width="12" height="3" fill="#D97706" />
          <rect x="94" y="18" width="12" height="2" fill="#FEF08A" />
          <rect x="98" y="10" width="5" height="5" fill="#FACC15" />
          <rect x="100" y="11" width="1" height="3" fill="#FEF08A" />
        </svg>
      );

    case "front-norte-hub":
      return (
        <svg
          viewBox="0 0 120 44"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="w-full h-24 rounded-lg border border-white/10 bg-[#0D0A1A]"
        >
          <rect x="0" y="0" width="120" height="44" fill="#0D0A1A" />
          <rect x="0" y="34" width="120" height="10" fill="#1A1330" />
          <rect x="0" y="34" width="120" height="1" fill="#A855F7" opacity="0.7" />
          {/* Nucleo neural central */}
          <rect x="50" y="11" width="20" height="18" fill="#312E81" />
          <rect x="52" y="13" width="16" height="14" fill="#1E1B4B" />
          <rect x="56" y="17" width="8" height="6" fill="#A855F7" />
          <rect x="58" y="19" width="4" height="2" fill={accent} />
          {/* Conexoes multiagente */}
          <rect x="30" y="19" width="20" height="2" fill="#8B5CF6" />
          <rect x="70" y="19" width="20" height="2" fill="#22D3EE" />
          {/* Nos agentes esquerda / direita */}
          <rect x="16" y="13" width="14" height="14" fill="#1E293B" />
          <rect x="19" y="16" width="8" height="5" fill="#0F172A" />
          <rect x="20" y="18" width="2" height="2" fill="#22D3EE" />
          <rect x="24" y="18" width="2" height="2" fill="#22D3EE" />
          <rect x="90" y="13" width="14" height="14" fill="#1E293B" />
          <rect x="93" y="16" width="8" height="5" fill="#0F172A" />
          <rect x="94" y="18" width="2" height="2" fill="#FACC15" />
          <rect x="98" y="18" width="2" height="2" fill="#FACC15" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 120 44"
          shapeRendering="crispEdges"
          aria-hidden="true"
          className="w-full h-24 rounded-lg border border-white/10 bg-[#0A1320]"
        >
          <rect x="0" y="0" width="120" height="44" fill="#0A1320" />
          <rect x="0" y="34" width="120" height="10" fill="#15243A" />
          <rect x="0" y="34" width="120" height="1" fill="#38BDF8" opacity="0.7" />
          {/* Caixas de estoque / PDV */}
          <rect x="16" y="18" width="16" height="16" fill="#B45309" />
          <rect x="18" y="20" width="12" height="12" fill="#D97706" />
          <rect x="22" y="20" width="4" height="4" fill="#FEF08A" />
          <rect x="35" y="14" width="18" height="20" fill="#92400E" />
          <rect x="37" y="16" width="14" height="16" fill="#B45309" />
          <rect x="42" y="16" width="4" height="5" fill="#FDE68A" />
          {/* Terminal PDV */}
          <rect x="68" y="10" width="34" height="20" fill="#1E293B" />
          <rect x="70" y="12" width="30" height="14" fill="#0F172A" />
          <rect x="73" y="15" width="14" height="2" fill="#38BDF8" />
          <rect x="73" y="19" width="20" height="2" fill="#10B981" />
          <rect x="73" y="23" width="10" height="2" fill="#FACC15" />
          <rect x="76" y="30" width="18" height="4" fill="#334155" />
        </svg>
      );
  }
}

/**
 * Cristal / Fogueira Save Point 16-Bits animado para a aba Contato.
 */
export function SaveCrystalSvg({
  mode,
  className = "w-10 h-12",
}: {
  mode: ThemeMode;
  className?: string;
}) {
  const c1 = mode === "mario" ? "#FEF08A" : mode === "zelda" ? "#6EE7B7" : "#67E8F9";
  const c2 = mode === "mario" ? "#FACC15" : mode === "zelda" ? "#10B981" : "#22D3EE";
  const c3 = mode === "mario" ? "#D97706" : mode === "zelda" ? "#047857" : "#7C3AED";

  return (
    <svg
      viewBox="0 0 20 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`${className} animate-crystal-hover`}
    >
      <rect x="9" y="2" width="2" height="2" fill={c1} />
      <rect x="7" y="4" width="6" height="3" fill={c1} />
      <rect x="5" y="7" width="10" height="6" fill={c2} />
      <rect x="7" y="7" width="3" height="6" fill={c1} opacity="0.7" />
      <rect x="7" y="13" width="6" height="4" fill={c3} />
      <rect x="9" y="17" width="2" height="2" fill={c3} />
      {/* Brilhos laterais */}
      <rect x="2" y="8" width="2" height="2" fill={c1} className="animate-pixel-twinkle" />
      <rect x="16" y="11" width="2" height="2" fill={c1} className="animate-pixel-twinkle" />
      {/* Base pedestal */}
      <rect x="5" y="21" width="10" height="2" fill="rgba(0,0,0,0.45)" />
    </svg>
  );
}
