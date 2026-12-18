export type Lang = "pt" | "en";
export type ThemeMode = "hybrid" | "mario" | "zelda";
export type TabId =
  | "start"
  | "experience"
  | "skills"
  | "education"
  | "projects"
  | "contact";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  worldTag: string;
  xpGain: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  level: number; // 0..100
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  inProgress?: boolean;
  progressPct: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  rarity: "EPIC" | "RARE" | "LEGENDARY";
  repoUrl?: string;
}

export interface ResumeContent {
  roleHeadline: string;
  badgeStatus: string;
  avatarSpeech: string[];
  summaryTitle: string;
  summaryParagraphs: string[];
  quickStats: Array<{ label: string; value: string; sub: string }>;
  tabs: Record<
    TabId,
    { label: string; marioWorld: string; zeldaRoom: string }
  >;
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  softSkills: string[];
  languages: Array<{ name: string; level: string; pct: number }>;
  education: EducationItem[];
  projects: ProjectItem[];
  atsKeywords: string[];
  ui: {
    downloadPdf: string;
    themeLabel: string;
    sfxOn: string;
    sfxOff: string;
    copyEmail: string;
    emailCopied: string;
    openWhatsapp: string;
    openLinkedin: string;
    openGithub: string;
    activeQuest: string;
    clearedQuest: string;
    inProgress: string;
    completed: string;
    softSkillsTitle: string;
    languagesTitle: string;
    atsTitle: string;
    contactTitle: string;
    contactSubtitle: string;
    clickAvatarHint: string;
    keyboardHint: string;
  };
}

export const PROFILE_CONSTANTS = {
  fullName: "Matheus de Souza da Mota Silveira",
  shortName: "Matheus de Souza",
  locationPt: "Recife, PE — Brasil",
  locationEn: "Recife, Pernambuco, Brazil",
  phoneDisplay: "(81) 99257-5152",
  phoneIntl: "+55 (81) 99257-5152",
  whatsappDigits: "5581992575152",
  email: "matheusxp21@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/matheus-de-souza-8135b5198/",
  githubUrl: "https://github.com/matheusxdbr12",
} as const;

export const TAB_ORDER: TabId[] = [
  "start",
  "experience",
  "skills",
  "education",
  "projects",
  "contact",
];

export const RESUME_CONTENT: Record<Lang, ResumeContent> = {
  pt: {
    roleHeadline:
      "Analista de Suporte de TI | IT Operations | Infraestrutura | Governança de Serviços (ITSM)",
    badgeStatus: "DISPONÍVEL PARA NOVOS DESAFIOS",
    avatarSpeech: [
      "Olá! +4 anos em TI, Infra & ITSM!",
      "Clique nos modos: Arcade, Mario ou Zelda!",
      "GLPI, Active Directory, SLA & Dados!",
      "Recife/PE → Pronto pra próxima fase!",
    ],
    summaryTitle: "Resumo Profissional",
    summaryParagraphs: [
      "Profissional de Tecnologia da Informação com mais de quatro anos de experiência em suporte técnico N1/N2, infraestrutura corporativa e gestão de serviços de TI (ITSM).",
      "Experiência sólida em administração do GLPI, Active Directory, Windows Server, gerenciamento de ativos, atendimento remoto e presencial e resolução de incidentes críticos — sempre orientado por indicadores de SLA, melhoria contínua de processos e alta satisfação dos usuários.",
      "Atualmente cursando pós-graduação em Business Intelligence, Big Data e Inteligência Artificial, ampliando atuação em análise de dados, automação de processos e sistemas web sob medida.",
    ],
    quickStats: [
      { label: "Experiência", value: "+4 Anos", sub: "TI & Operações" },
      { label: "Especialidade", value: "N1 / N2", sub: "ITSM & GLPI" },
      { label: "Formação Atual", value: "Pós BI & IA", sub: "Faculdade Focus" },
      { label: "Base", value: "Recife/PE", sub: "Remoto / Presencial" },
    ],
    tabs: {
      start: { label: "Início", marioWorld: "WORLD 1-1", zeldaRoom: "HERO HALL" },
      experience: {
        label: "Experiência",
        marioWorld: "WORLD 1-2",
        zeldaRoom: "QUEST LOG",
      },
      skills: {
        label: "Skills",
        marioWorld: "WORLD 1-3",
        zeldaRoom: "INVENTORY",
      },
      education: {
        label: "Formação",
        marioWorld: "WORLD 1-4",
        zeldaRoom: "ACADEMY",
      },
      projects: {
        label: "Projetos",
        marioWorld: "WORLD 1-5",
        zeldaRoom: "TREASURES",
      },
      contact: {
        label: "Contato",
        marioWorld: "WORLD 1-6",
        zeldaRoom: "SAVE POINT",
      },
    },
    experiences: [
      {
        id: "pronet",
        company: "Pronet Tecnologia e Engenharia",
        role: "Analista de Suporte de TI",
        period: "Junho de 2024 – Presente",
        current: true,
        worldTag: "FASE ATUAL",
        xpGain: "+2400 XP",
        highlights: [
          "Atendimento diário de chamados N1 e N2, realizando diagnóstico e resolução de incidentes em hardware, software, sistemas corporativos e infraestrutura com elevados índices de SLA.",
          "Governança e Processos (ITSM): administração da plataforma GLPI, gestão da fila de chamados, monitoramento de indicadores de SLA, categorização de incidentes e otimização de fluxos.",
          "Controle de Ativos: gerenciamento técnico do inventário de hardware, garantindo rastreabilidade, ciclo de vida e auditoria.",
        ],
        tags: ["GLPI", "ITSM", "SLA", "Suporte N1/N2", "Gestão de Ativos", "Windows"],
      },
      {
        id: "rm",
        company: "RM Terceirização",
        role: "Técnico de Suporte em TI",
        period: "Março de 2023 – Outubro de 2023",
        worldTag: "CONCLUÍDA",
        xpGain: "+1400 XP",
        highlights: [
          "Disponibilidade de Hardware: manutenções preventivas e corretivas em desktops, notebooks e periféricos.",
          "Infraestrutura de Redes: configuração de switches, racks e cabeamento estruturado.",
          "Conectividade: diagnóstico e resolução de problemas lógicos e ajuste de roteadores corporativos.",
        ],
        tags: ["Redes TCP/IP", "Switches & Racks", "Cabeamento", "Hardware"],
      },
      {
        id: "setta",
        company: "Setta Serviços Especializados",
        role: "Técnico de Suporte de TI",
        period: "Junho de 2022 – Março de 2023",
        worldTag: "CONCLUÍDA",
        xpGain: "+1300 XP",
        highlights: [
          "Continuidade de Negócio: suporte técnico N1/N2 a usuários internos, mitigando riscos operacionais.",
          "Documentação e Processos: elaboração de documentações técnicas e controle de ordens de serviço.",
        ],
        tags: ["Suporte N1/N2", "Documentação", "Ordens de Serviço", "Continuidade"],
      },
      {
        id: "soft-valle",
        company: "Soft Valle",
        role: "Analista de Suporte de TI",
        period: "Fevereiro de 2022 – Junho de 2022",
        worldTag: "CONCLUÍDA",
        xpGain: "+950 XP",
        highlights: [
          "Treinamento e Implantação: capacitação de mais de 50 profissionais de saúde no sistema ERP CELK Saúde.",
          "Logística e Chamados: monitoramento de chamados e controle de estoque/inventário via sistema Milvus.",
        ],
        tags: ["ERP CELK Saúde", "Treinamento (+50)", "Milvus", "Inventário"],
      },
    ],
    skillGroups: [
      {
        id: "itsm",
        title: "Governança & ITSM",
        level: 94,
        items: ["GLPI", "Gestão de Incidentes", "Gestão de Mudanças", "SLA", "Milvus"],
      },
      {
        id: "infra",
        title: "Infraestrutura & Redes",
        level: 88,
        items: [
          "Active Directory",
          "DNS",
          "VPN",
          "Redes TCP/IP",
          "Cabeamento Estruturado",
        ],
      },
      {
        id: "os",
        title: "Sistemas Operacionais",
        level: 92,
        items: ["Windows 10", "Windows 11", "Windows Server"],
      },
      {
        id: "hardware",
        title: "Hardware & Ativos",
        level: 95,
        items: [
          "Desktop & Notebook",
          "Impressoras",
          "Inventário & Ciclo de Vida",
          "Manutenção Preventiva/Corretiva",
        ],
      },
      {
        id: "data",
        title: "Dados, BI & Automação",
        level: 78,
        items: ["SQL", "Google Sheets Avançado", "Looker Studio", "Automação com IA"],
      },
    ],
    softSkills: [
      "Pensamento Analítico",
      "Atendimento ao Cliente",
      "Trabalho em Equipe",
      "Gestão de Prioridades",
      "Comunicação Técnica",
      "Resolução de Problemas",
      "Aprendizado Contínuo",
      "Melhoria de Processos",
    ],
    languages: [
      { name: "Português", level: "Nativo", pct: 100 },
      { name: "Inglês", level: "A2 (Técnico / Leitura)", pct: 45 },
    ],
    education: [
      {
        id: "pos-bi",
        degree: "Pós-Graduação em Business Intelligence, Big Data e Inteligência Artificial",
        institution: "Faculdade Focus",
        status: "Em andamento",
        inProgress: true,
        progressPct: 68,
      },
      {
        id: "ads",
        degree: "Graduação em Análise e Desenvolvimento de Sistemas",
        institution: "UNINASSAU",
        status: "Concluído em 07/2023",
        inProgress: false,
        progressPct: 100,
      },
    ],
    projects: [
      {
        id: "optimize-os",
        name: "Optimize OS",
        tagline: "ERP de Assistência Técnica com Bancada Kanban, QR Code & Estoque",
        description:
          "Sistema completo de controle de Ordens de Serviço com triagem fotográfica, etiquetas térmicas com QR Code, leitor de câmera ao vivo, baixa atômica de peças e emissão de Termo de Garantia CDC.",
        stack: ["Next.js 16", "React 19", "Prisma", "SQLite", "Three.js", "Tailwind v4"],
        rarity: "LEGENDARY",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "banco-do-norte",
        name: "Banco-Do-Norte",
        tagline: "PWA Sovereign de Controle Financeiro Local & Privado",
        description:
          "Aplicação financeira pessoal com autenticação por PIN (scrypt), proteção CSRF/LAN, score de saúde financeira radial, controle de faturas e acesso mobile em rede local via QR Code.",
        stack: ["Next.js 16", "TypeScript", "SQLite", "Zod", "PWA"],
        rarity: "EPIC",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "front-norte-hub",
        name: "Centro de Comandos Front Norte",
        tagline: "Hub Multiagente de Automação & Produtividade com LLMs Locais",
        description:
          "Orquestrador web para execução de agentes especializados, integração com Ollama GPU e nuvem, Kanban com View Transitions e geração de arte técnica.",
        stack: ["Python", "HTML/CSS Moderno", "Ollama", "Multi-Agent"],
        rarity: "EPIC",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "quioestoque",
        name: "Quioestoque",
        tagline: "Sistema B2B de Estoque & Frente de Caixa (PDV)",
        description:
          "Controle ágil de insumos, inventário com alertas de nível mínimo, modais nativos acessíveis e fluxos otimizados para operação diária.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite"],
        rarity: "RARE",
        repoUrl: "https://github.com/matheusxdbr12",
      },
    ],
    atsKeywords: [
      "Suporte de TI",
      "Service Desk",
      "IT Operations",
      "ITSM",
      "GLPI",
      "Active Directory",
      "Windows Server",
      "SLA",
      "Gestão de Incidentes",
      "Gestão de Ativos",
      "Redes TCP/IP",
      "Cabeamento Estruturado",
      "Hardware",
      "SQL",
      "Looker Studio",
      "Google Sheets",
    ],
    ui: {
      downloadPdf: "Imprimir / PDF",
      themeLabel: "Modo Visual",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
      copyEmail: "Copiar E-mail",
      emailCopied: "E-mail copiado!",
      openWhatsapp: "Chamar no WhatsApp",
      openLinkedin: "Abrir LinkedIn",
      openGithub: "Ver GitHub",
      activeQuest: "Em andamento",
      clearedQuest: "Concluída",
      inProgress: "Em andamento",
      completed: "Concluído",
      softSkillsTitle: "Competências Comportamentais",
      languagesTitle: "Idiomas",
      atsTitle: "Palavras-Chave (ATS / Recrutadores)",
      contactTitle: "Save Point — Vamos Conversar?",
      contactSubtitle:
        "Aberto a oportunidades em Suporte de TI N2, IT Operations, Infraestrutura, ITSM e Automação/Dados.",
      clickAvatarHint: "Clique no personagem!",
      keyboardHint: "Dica: use as setas ← → ou teclas 1–6 para trocar de fase.",
    },
  },
  en: {
    roleHeadline:
      "IT Support Analyst | IT Operations | Infrastructure | IT Service Management (ITSM)",
    badgeStatus: "OPEN TO NEW OPPORTUNITIES",
    avatarSpeech: [
      "Hi! 4+ years in IT Support & ITSM!",
      "Switch themes: Arcade, Mario or Zelda!",
      "GLPI, Active Directory, SLA & Data!",
      "Recife, Brazil → Ready for Level Up!",
    ],
    summaryTitle: "Professional Summary",
    summaryParagraphs: [
      "IT Support Analyst with over four years of experience providing Level 1 and Level 2 technical support, IT infrastructure administration, and IT Service Management (ITSM). Experienced in incident management, service request fulfillment, asset management, SLA monitoring, and end-user support in corporate environments.",
      "Strong background in Windows environments, Active Directory, Windows Server, networking, hardware maintenance, and technical documentation. Proven ability to improve operational efficiency, optimize IT processes, and deliver high-quality technical support while maintaining excellent customer satisfaction.",
      "Currently pursuing a postgraduate degree in Business Intelligence, Big Data, and Artificial Intelligence, continuously expanding expertise in data analysis, automation, and emerging technologies.",
    ],
    quickStats: [
      { label: "Experience", value: "4+ Yrs", sub: "IT & Operations" },
      { label: "Core Focus", value: "L1 / L2", sub: "ITSM & GLPI" },
      { label: "Postgrad", value: "BI & AI", sub: "Faculdade Focus" },
      { label: "Location", value: "Recife, BR", sub: "Remote / Onsite" },
    ],
    tabs: {
      start: { label: "Start", marioWorld: "WORLD 1-1", zeldaRoom: "HERO HALL" },
      experience: {
        label: "Experience",
        marioWorld: "WORLD 1-2",
        zeldaRoom: "QUEST LOG",
      },
      skills: {
        label: "Skills",
        marioWorld: "WORLD 1-3",
        zeldaRoom: "INVENTORY",
      },
      education: {
        label: "Education",
        marioWorld: "WORLD 1-4",
        zeldaRoom: "ACADEMY",
      },
      projects: {
        label: "Projects",
        marioWorld: "WORLD 1-5",
        zeldaRoom: "TREASURES",
      },
      contact: {
        label: "Contact",
        marioWorld: "WORLD 1-6",
        zeldaRoom: "SAVE POINT",
      },
    },
    experiences: [
      {
        id: "pronet",
        company: "Pronet Tecnologia e Engenharia",
        role: "IT Support Analyst",
        period: "June 2024 – Present",
        current: true,
        worldTag: "ACTIVE STAGE",
        xpGain: "+2400 XP",
        highlights: [
          "Provide Level 1 and Level 2 technical support through remote and onsite assistance.",
          "Manage incidents and service requests following ITSM best practices and administer the GLPI service desk platform ensuring SLA compliance.",
          "Maintain hardware inventory and IT asset lifecycle documentation; troubleshoot Windows workstations, peripherals, and enterprise applications.",
        ],
        tags: ["GLPI", "ITSM", "SLA", "L1/L2 Support", "Asset Lifecycle", "Windows"],
      },
      {
        id: "rm",
        company: "RM Terceirização",
        role: "IT Support Technician",
        period: "March 2023 – October 2023",
        worldTag: "CLEARED",
        xpGain: "+1400 XP",
        highlights: [
          "Performed preventive and corrective maintenance on desktops, laptops, and peripherals.",
          "Installed and configured network equipment, switches, structured cabling, and communication racks.",
          "Diagnosed and resolved network connectivity issues and configured corporate routers.",
        ],
        tags: ["Networking", "Switches & Racks", "Structured Cabling", "Hardware"],
      },
      {
        id: "setta",
        company: "Setta Serviços Especializados",
        role: "IT Support Technician",
        period: "June 2022 – March 2023",
        worldTag: "CLEARED",
        xpGain: "+1300 XP",
        highlights: [
          "Delivered Level 1 and Level 2 technical support for internal users.",
          "Created and maintained technical documentation, operational procedures, service requests, and work orders to sustain business continuity.",
        ],
        tags: ["L1/L2 Support", "Documentation", "Work Orders", "Business Continuity"],
      },
      {
        id: "soft-valle",
        company: "Soft Valle",
        role: "IT Support Analyst",
        period: "February 2022 – June 2022",
        worldTag: "CLEARED",
        xpGain: "+950 XP",
        highlights: [
          "Conducted implementation and user training for the CELK Healthcare ERP system, training over 50 healthcare professionals.",
          "Managed support tickets and inventory using the Milvus platform during ERP implementation projects.",
        ],
        tags: ["CELK ERP", "Training (50+)", "Milvus", "Inventory"],
      },
    ],
    skillGroups: [
      {
        id: "itsm",
        title: "IT Service Management",
        level: 94,
        items: [
          "GLPI",
          "ITSM",
          "Incident Management",
          "Service Request Management",
          "SLA Monitoring",
        ],
      },
      {
        id: "infra",
        title: "OS & Infrastructure",
        level: 88,
        items: [
          "Windows 10 / 11",
          "Windows Server",
          "Active Directory",
          "Enterprise Networking",
          "Structured Cabling",
        ],
      },
      {
        id: "hardware",
        title: "Hardware & Assets",
        level: 95,
        items: [
          "Advanced Hardware Troubleshooting",
          "Desktop & Laptop Maintenance",
          "Warranty Management",
          "Asset Lifecycle Management",
        ],
      },
      {
        id: "data",
        title: "Data & Reporting",
        level: 78,
        items: ["SQL", "Google Sheets (Advanced)", "Looker Studio", "AI Automation"],
      },
    ],
    softSkills: [
      "Problem Solving",
      "Customer Service",
      "Team Collaboration",
      "Leadership",
      "Process Improvement",
      "Analytical Thinking",
      "Strategic Planning",
      "Communication Skills",
      "Time Management",
      "Adaptability",
      "Continuous Learning",
    ],
    languages: [
      { name: "Portuguese", level: "Native", pct: 100 },
      { name: "English", level: "A2 (Technical Reading)", pct: 45 },
    ],
    education: [
      {
        id: "pos-bi",
        degree:
          "Postgraduate Degree in Business Intelligence, Big Data and Artificial Intelligence",
        institution: "Faculdade Focus",
        status: "In Progress",
        inProgress: true,
        progressPct: 68,
      },
      {
        id: "ads",
        degree: "Bachelor's Degree in Systems Analysis and Development",
        institution: "UNINASSAU",
        status: "Completed: July 2023",
        inProgress: false,
        progressPct: 100,
      },
    ],
    projects: [
      {
        id: "optimize-os",
        name: "Optimize OS",
        tagline: "Repair Lab ERP with Kanban Board, QR Labels & Inventory",
        description:
          "Full-stack work-order platform featuring photographic check-in checklists, live camera QR scanning, atomic parts inventory tracking, and consumer warranty terms.",
        stack: ["Next.js 16", "React 19", "Prisma", "SQLite", "Three.js", "Tailwind v4"],
        rarity: "LEGENDARY",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "banco-do-norte",
        name: "Banco-Do-Norte",
        tagline: "Sovereign Local-First Personal Finance PWA",
        description:
          "Private personal finance manager featuring scrypt PIN lock, LAN mobile PWA access via QR code, financial health score telemetry, and bill tracking.",
        stack: ["Next.js 16", "TypeScript", "SQLite", "Zod", "PWA"],
        rarity: "EPIC",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "front-norte-hub",
        name: "Front Norte Command Center",
        tagline: "Multi-Agent Local AI Orchestration Hub",
        description:
          "Tactical web workspace coordinating specialized AI agents across local Ollama GPUs and cloud APIs with Kanban View Transitions and automation tools.",
        stack: ["Python", "Modern Web", "Ollama", "Multi-Agent"],
        rarity: "EPIC",
        repoUrl: "https://github.com/matheusxdbr12",
      },
      {
        id: "quioestoque",
        name: "Quioestoque",
        tagline: "B2B Stock & Point-of-Sale System",
        description:
          "Fast inventory and POS management with low-stock threshold alerts, accessible native dialogs, and clean operational workflows.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite"],
        rarity: "RARE",
        repoUrl: "https://github.com/matheusxdbr12",
      },
    ],
    atsKeywords: [
      "IT Support",
      "Service Desk",
      "Technical Support",
      "Help Desk",
      "IT Operations",
      "Windows Server",
      "Active Directory",
      "Microsoft Windows",
      "Incident Management",
      "ITSM",
      "GLPI",
      "Networking",
      "Hardware Support",
      "SQL",
      "Looker Studio",
      "Google Sheets",
      "Asset Management",
      "SLA",
      "Infrastructure Support",
      "Desktop Support",
      "Troubleshooting",
      "End User Support",
      "Customer Support",
    ],
    ui: {
      downloadPdf: "Print / Save PDF",
      themeLabel: "Visual Mode",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
      copyEmail: "Copy Email",
      emailCopied: "Email copied!",
      openWhatsapp: "Chat on WhatsApp",
      openLinkedin: "Open LinkedIn",
      openGithub: "View GitHub",
      activeQuest: "Active",
      clearedQuest: "Cleared",
      inProgress: "In Progress",
      completed: "Completed",
      softSkillsTitle: "Soft Skills",
      languagesTitle: "Languages",
      atsTitle: "Keywords (ATS)",
      contactTitle: "Save Point — Let's Connect!",
      contactSubtitle:
        "Available for IT Support Analyst, IT Operations, Infrastructure, ITSM, and Automation/Data roles.",
      clickAvatarHint: "Click the hero!",
      keyboardHint: "Tip: use ← → arrow keys or keys 1–6 to switch stages.",
    },
  },
};
