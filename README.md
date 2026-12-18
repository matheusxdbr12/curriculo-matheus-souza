<div align="center">

# 🕹️ Matheus de Souza — Currículo Interativo 16-Bits

**Analista de Suporte de TI • IT Operations • Infraestrutura • Governança de Serviços (ITSM)**

[![Live Demo](https://img.shields.io/badge/🌐_Acessar_Currículo_Online-8B5CF6?style=for-the-badge)](https://matheusxdbr12.github.io/curriculo-matheus-souza/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/matheus-de-souza-8135b5198/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5581992575152)

![React 19](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=fff)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)
![Motion](https://img.shields.io/badge/Motion-FACC15?style=flat-square&logoColor=000)
![Bilíngue PT/EN](https://img.shields.io/badge/Idiomas-PT--BR_%7C_EN-10B981?style=flat-square)
![ATS Print Ready](https://img.shields.io/badge/PDF_%2F_ATS-Print_Ready-A855F7?style=flat-square)

</div>

---

## 🎯 Sobre o Projeto

Portfólio e currículo web interativo desenvolvido por **Matheus de Souza da Mota Silveira** (Recife, PE), unindo **leitura executiva para recrutadores** com uma experiência interativa inspirada nos clássicos **8/16-Bits** (*Super Mario World* e *The Legend of Zelda*).

O projeto apresenta mais de **4 anos de atuação em Suporte de TI N1/N2, Infraestrutura Corporativa, GLPI/ITSM, Active Directory, Windows Server e Gestão de Ativos**, além da formação em **Análise e Desenvolvimento de Sistemas (UNINASSAU)**, da **Pós-Graduação em Business Intelligence, Big Data e Inteligência Artificial (Faculdade Focus)** e de sistemas full-stack próprios.

---

## 🎨 3 Modos Visuais Moldáveis em Tempo Real

Alterne entre os três mundos diretamente pelo HUD superior com **1 clique**:

| Modo | Inspiração | Destaques Visuais |
| :--- | :--- | :--- |
| **Dark-Arcade** *(Padrão)* | UI Moderna + Arcade | Painéis *Liquid Glass* com spotlight seguindo o mouse, skyline tech no horizonte, pílula física com mola e alta legibilidade executiva. |
| **16-Bit Mario** | *Super Mario World* | Fases `WORLD 1-1` a `1-6`, colinas e nuvens pixeladas, canos verdes, bloco `?` interativo com moedas (`+100 XP`) e saltos parabólicos entre abas. |
| **16-Bit Zelda** | *A Link to the Past* | Floresta e castelo de Hyrule ao fundo, vaga-lumes dourados, corações (`♥`), rupias, Triforce, baús de tesouro e transição direcional estilo sala de dungeon. |

---

## ✨ Principais Recursos

- **Avatar Pixel-Art 16-Bits Personalizado (`32×36` SVG):** desenhado em matriz vetorial com `shape-rendering="crispEdges"` (nitidez perfeita em qualquer tela), ciclo harmônico de caminhada em 4 quadros, piscada natural em 3 estágios, respiração suave, *squash & stretch*, poeira nos pés e barra de emotes clicáveis (**Acenar**, **Pular**, **Vitória**).
- **Trilha Interativa de Fases + Transições Direcionais:** ao navegar entre as 6 seções (**Início · Experiência · Skills · Formação · Projetos · Contato**), o personagem percorre a pista na direção da navegação com duração proporcional à distância.
- **Mini-Dioramas Pixel-Art nos Projetos:** ilustrações vetoriais exclusivas para **Optimize OS**, **Banco-Do-Norte**, **Centro de Comandos Front Norte** e **Quioestoque**.
- **100% Bilíngue (`PT-BR` / `EN`):** alternância instantânea entre os currículos em português e inglês.
- **Currículo Executivo A4 para Recrutadores & ATS (`@media print`):** o botão **Imprimir / PDF** oculta toda a interface gamer e gera uma folha limpa, branco e preto, estruturada para leitura humana e triagem ATS no idioma ativo.
- **Efeitos Sonoros 8-Bits Opcionais:** sintetizador chiptune puro em **Web Audio API** (0 KB de áudio externo), **mutado por padrão** (`SFX: OFF`) para conforto em ambiente corporativo.
- **Acessibilidade & Performance:** suporte completo a teclado (`←` `→` e teclas `1`–`6`), controle de pausa do cenário animado (WCAG 2.2.2), respeito estrito a `prefers-reduced-motion`, contraste WCAG AA e animações restritas ao compositor GPU (`transform` / `opacity`).

---

## 🧱 Arquitetura & Stack

```text
src/
├── components/
│   ├── MatheusPixelAvatar.tsx      # Sprite vetorial 32x36 (16-Bits) + ícones pixel
│   ├── StageTrackRail.tsx          # Pista de fases interativa + barra de abas spring
│   ├── RetroAtmosphereBackdrop.tsx # Panoramas 16-Bits animados (Arcade, Mario, Zelda)
│   ├── RetroSpotlightPanel.tsx     # Painéis polimórficos (Glass Spotlight / Bevel / Hyrule)
│   ├── ProjectPixelArt.tsx         # Mini-dioramas 16-Bits dos projetos + Save Crystal
│   └── PrintableResume.tsx         # Folha A4 executiva limpa (@media print)
├── data/
│   └── resumeData.ts               # Base estruturada bilíngue (PT-BR / EN)
└── lib/
    └── retroAudio.ts               # Sintetizador 8-Bits Web Audio API (opt-in)
```

---

## 🚀 Executar Localmente

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento
npm run dev

# Build de produção (TypeScript + Vite)
npm run build
```

> O deploy para **GitHub Pages** é automatizado via GitHub Actions em [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) a cada `push` na branch `main`.

---

## 📬 Contato

- **Localização:** Recife, PE — Brasil
- **E-mail:** [matheusxp21@gmail.com](mailto:matheusxp21@gmail.com)
- **WhatsApp:** [+55 (81) 99257-5152](https://wa.me/5581992575152)
- **LinkedIn:** [linkedin.com/in/matheus-de-souza-8135b5198](https://www.linkedin.com/in/matheus-de-souza-8135b5198/)
- **GitHub:** [github.com/matheusxdbr12](https://github.com/matheusxdbr12)
