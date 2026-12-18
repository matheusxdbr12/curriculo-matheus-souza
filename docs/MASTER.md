# MASTER.md — Currículo Interativo 8-Bits (Matheus de Souza)

> Contrato visual canônico (*Design System First*) do portfólio/currículo interativo em rede de **Matheus de Souza da Mota Silveira**.
> Arquitetura moldável com **3 temas alternáveis em tempo real**, sprite pixel-art fiel aos traços físicos do Matheus, transições direcionais de abas/fases, bilíngue (PT-BR / EN) e folha de impressão executiva (`@media print`).

---

## 1. Os 3 Arquétipos Moldáveis (Troca em 1 Clique)

| Modo | Estética | Paleta Principal (60-30-10) | Transição de Aba & Comportamento do Avatar |
| :--- | :--- | :--- | :--- |
| **`hybrid` (Padrão)** | **Modern Dark-Arcade** | 60% `#090B14` obsidiana · 30% `#121626` glass · 10% `#8B5CF6` / `#22D3EE` / `#10B981` | Pílula spring `layoutId`, slide direcional suave (`easeOutExpo`), avatar caminha na trilha pixel superior. |
| **`mario`** | **Plataforma 8-Bits (Super Mario World)** | 60% `#172554` céu noturno pixel + tijolo `#9A3412` · 30% `#1E293B` blocos com borda pixel · 10% `#FACC15` ouro moeda / `#EF4444` vermelho | Fases `WORLD 1-1`..`1-6`, blocos `?` interativos que soltam moedas (`+100 XP`), avatar corre e salta em arco parabólico ao trocar de aba. |
| **`zelda`** | **Overworld RPG 16-Bits (A Link to the Past)** | 60% `#052E24` floresta esmeralda · 30% `#0B3B2E` pedra antiga com moldura dupla dourada · 10% `#F59E0B` ouro triforce / `#34D399` rupia | HUD com corações (`♥`), baús de tesouro nos projetos, transição direcional estilo rolagem de sala de dungeon (`screen scroll`). |

---

## 2. Identidade do Personagem Pixel-Art (`MatheusPixelAvatar`)

Baseado diretamente na foto de referência de Matheus Souza (grade vetorial `24×28`, `shape-rendering="crispEdges"`):
- **Cabelo:** curto escuro com degradê/fade lateral (`#1B1512`, `#2D221C`).
- **Assinatura visual:** headset/fone over-ear preto fosco (`#0F172A`, `#334155`) com micro-LED de acento dinâmico conforme o tema ativo.
- **Rosto & Barba:** pele clara-oliva quente (`#E8BAA0` / sombra `#D29C7E`), sobrancelhas escuras marcadas, olhos expressivos com piscada animada, barba cheia curta bem aparada + bigode + cavanhaque (`#241B16`, `#3A2C24`).
- **Vestimenta:** camisa polo/gola preta com alças de mochila técnica (`#11141D`, `#1F2537`).
- **Estados animados:** `idle` (respiração + piscada), `walk` (2 quadros alternando pernas e direção esquerda/direita), `jump` (braço erguido estilo Mario), `wave` (saudação interativa ao clicar no avatar) e `victory` (na aba Contato).

---

## 3. Tipografia & Acessibilidade

- **Pixel HUD / Badges / Títulos de Fase:** `'Press Start 2P'` & `'Silkscreen'` (somente em elementos curtos/HUD — nunca em blocos longos de texto!).
- **Leitura Principal (Recrutadores & ATS):** `'Space Grotesk'` (alta legibilidade, `text-wrap: balance` / `pretty`, contraste WCAG AA >= 4.5:1 em todos os 3 temas).
- **Dados / Datas / Métricas / XP:** `'JetBrains Mono'` com `tabular-nums`.
- **Acessibilidade obrigatória (MWG):**
  - `prefers-reduced-motion`: opt-in espacial via `no-preference`, mantendo navegação e leitura 100% funcionais sem movimento.
  - **Áudio 8-Bits (Web Audio API):** **MUTADO por padrão** (`SFX: OFF`), ativável por botão explícito no HUD.
  - **`@media print`:** oculta HUD/botões/canvas 8-bits e renderiza um currículo A4 limpo, branco e preto, estruturado para recrutadores e sistemas ATS.
