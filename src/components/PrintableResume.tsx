import {
  PROFILE_CONSTANTS,
  type Lang,
  type ResumeContent,
} from "../data/resumeData";

interface PrintableResumeProps {
  lang: Lang;
  content: ResumeContent;
}

/**
 * Folha executiva A4 (branco/preto limpo, ATS-friendly) exibida exclusivamente
 * ao clicar em "Imprimir / Salvar PDF" (@media print).
 */
export function PrintableResume({ lang, content }: PrintableResumeProps) {
  const location =
    lang === "pt" ? PROFILE_CONSTANTS.locationPt : PROFILE_CONSTANTS.locationEn;

  return (
    <article className="print-only-cv max-w-[210mm] mx-auto p-6 text-slate-900 bg-white text-[11px] leading-relaxed">
      <header className="border-b-2 border-slate-900 pb-3 mb-4">
        <h1 className="text-xl font-black tracking-tight text-slate-950">
          {PROFILE_CONSTANTS.fullName.toUpperCase()}
        </h1>
        <p className="text-xs font-semibold text-slate-700 mt-0.5">
          {content.roleHeadline}
        </p>
        <p className="text-[10px] text-slate-600 mt-1">
          {location} • {PROFILE_CONSTANTS.phoneIntl} • {PROFILE_CONSTANTS.email}{" "}
          • LinkedIn: {PROFILE_CONSTANTS.linkedinUrl} • GitHub:{" "}
          {PROFILE_CONSTANTS.githubUrl}
        </p>
      </header>

      <section className="mb-4">
        <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-1.5">
          {content.summaryTitle}
        </h2>
        <div className="space-y-1.5">
          {content.summaryParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-2">
          {lang === "pt" ? "Experiência Profissional" : "Professional Experience"}
        </h2>
        <div className="space-y-3">
          {content.experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-950">
                  {exp.company} — {exp.role}
                </h3>
                <span className="text-[10px] text-slate-600 italic">
                  {exp.period}
                </span>
              </div>
              <ul className="list-disc pl-4 mt-1 space-y-0.5">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-1.5">
          {lang === "pt" ? "Formação Acadêmica" : "Education"}
        </h2>
        <ul className="space-y-1">
          {content.education.map((edu) => (
            <li key={edu.id}>
              <strong>{edu.degree}</strong> — {edu.institution} ({edu.status})
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-1.5">
          {lang === "pt" ? "Competências Técnicas" : "Technical Skills"}
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
          {content.skillGroups.map((group) => (
            <p key={group.id}>
              <strong>{group.title}:</strong> {group.items.join(", ")}
            </p>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-6 mb-3">
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-1">
            {content.ui.softSkillsTitle}
          </h2>
          <p>{content.softSkills.join(" • ")}</p>
        </div>
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider border-b border-slate-300 pb-1 mb-1">
            {content.ui.languagesTitle}
          </h2>
          <ul className="space-y-0.5">
            {content.languages.map((l) => (
              <li key={l.name}>
                <strong>{l.name}:</strong> {l.level}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-slate-300 pt-2 text-[9px] text-slate-600">
        <strong>ATS Keywords:</strong> {content.atsKeywords.join(" • ")}
      </footer>
    </article>
  );
}
