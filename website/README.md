# Giórgia Ghinato — Landing Page Institucional

Landing page profissional para **Giórgia Ghinato**, executiva de mídia na EZCUZÊ
Agência de Propaganda, em Florianópolis/SC. Projeto construído em React + TypeScript +
Vite + Tailwind CSS v4, com foco em design editorial, performance, acessibilidade e
SEO.

## Estrutura

```
website/
├─ public/
│  ├─ images/foto-giorgia.jpeg   # foto principal (também pré-carregada)
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ assets/images/              # alias para a foto (build-time)
│  ├─ components/
│  │  ├─ ui/                      # Button, Card, Kicker, Reveal, Section,
│  │  │                           # SectionHeading, Stagger, TimelineItem
│  │  ├─ layout/                  # Header, Footer, Seo
│  │  └─ sections/                # Hero, Sobre, Especialidades, Trajetoria,
│  │                              # Resultados, Clientes, Formacao, Contato
│  ├─ data/                       # site, navigation, specialties, trajectory,
│  │                              # achievements, credentials, clients
│  ├─ hooks/                      # useActiveSection, usePrefersReducedMotion,
│  │                              # useScrolledBeyond
│  ├─ types/                      # tipagem única do domínio
│  ├─ utils/                      # scroll, asyncables
│  ├─ styles/globals.css          # Tailwind v4 + design tokens editoriais
│  ├─ App.tsx                     # Suspense + lazy-loading das seções
│  └─ main.tsx                    # HelmetProvider + StrictMode
└─ index.html                     # fonts preloaded, skip link, meta base
```

### Arquitetura

- **Baixo acoplamento, alta coesão**: cada seção é um componente independente; dados
  vivem em `src/data/` tipados em `src/types/`.
- **Code splitting**: `Trajetoria`, `Resultados`, `Clientes`, `Formacao` e `Contato`
  são carregadas via `React.lazy` + `Suspense` para reduzir o bundle inicial.
- **`framer-motion` em chunk separado** (build manualChunks) — só carrega quando há
  animação visível.
- **Sem `any`**: toda a tipagem é explícita; `tsconfig.app.json` em modo bundler
  rigoroso (`noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`).
- **Alias `@/`** configurado em `tsconfig.app.json` e `vite.config.ts`.

### Bibliotecas

| Biblioteca                  | Motivo                                             |
| --------------------------- | -------------------------------------------------- |
| `react` + `react-dom` 19.x  | runtime                                            |
| `typescript` ~6.x           | tipagem estrita                                    |
| `vite` 8.x                  | bundler/dev server                                 |
| `tailwindcss` 4.x + plugin  | estilo utilitário com `@theme` tokens              |
| `framer-motion` 12.x        | microinterações suaves respeitando reduced-motion  |
| `react-helmet-async` 3.x     | meta tags, Open Graph, JSON-LD                      |
| `react-intersection-observer` | disponível para futuros hooks de viewport        |

## Como executar

```bash
cd website
npm install
npm run dev      #localhost:5173
npm run build    # tsc -b && vite build  → dist/
npm run preview  # serve o dist/ em localhost:4173
```

Antes de um commit, rode:

```bash
npm run lint      # oxlint
npm run build     # typecheck + build de produção
```

## Como fazer deploy

O projeto gera estáticos em `website/dist/`. A repo já inclui `vercel.json` na raiz
apontando para essa pasta, então o deploy no Vercel é direto.

### Vercel (recomendado)

1. Suba o repositório para o GitHub (sem a pasta `website/node_modules`, `CV/`,
   `images/`, `.opencode/` — ver `.gitignore`).
2. Em vercel.com → **Add New → Project** → importe o repositório do GitHub.
3. O Vercel detecta automaticamente o `vercel.json`. Confirme:
   - **Framework preset**: Vite
   - **Build command**: `cd website && npm run build`
   - **Output directory**: `website/dist`
4. Clique em **Deploy**. Pronto.

Se preferir via CLI:

```bash
npm i -g vercel     # uma única vez
vercel              # link do projeto; linka com a conta e o repo
vercel --prod       # promove a produção
```

### Outros hosts estáticos

Gere o build (`cd website && npm run build`) e publique a pasta `website/dist/`
em qualquer host: Netlify (`Publish directory: website/dist`), Cloudflare Pages
(`Build output directory: website/dist`), GitHub Pages, etc.

### Configuração de domínio

Após apontar o domínio definitivo (ex.: `giorgiaghinato.com.br`), ajuste em:

- `src/data/site.ts` → `siteUrl`, `contact.email`, `contact.emailHref`,
  `contact.linkedinHref`
- `public/robots.txt` → URL do sitemap
- `public/sitemap.xml` → `<loc>`

### Canais de contato configurados

- **E-mail** (primário, preenchido): `mailto:g.ghinato@gmail.com`
- **LinkedIn** (secundário, contornado):
  `https://br.linkedin.com/in/gi%C3%B3rgia-ghinato-70949582`
- **WhatsApp**: removido a pedido.

Para trocar LinkedIn/e-mail depois, edite `src/data/site.ts`.

## Copy final

Todas as copies vivem nos componentes de seção e nos arquivos `src/data/*`. Foram
escritas como copywriting institucional (sem frases genéricas de IA), baseadas
estritamente no currículo enviado. Para ajustar:

- **Headline / subheadline** → `src/components/sections/Hero.tsx`
- **Texto institucional** → `src/components/sections/Sobre.tsx`
- **Especialidades** → `src/data/specialties.ts`
- **Tragetória** → `src/data/trajectory.ts`
- **Resultados** → `src/data/achievements.ts`
- **Clientes** → `src/data/clients.ts`
- **Formação e reconhecimentos** → `src/data/credentials.ts`
- **CTA de contato** → `src/components/sections/Contato.tsx`

## Sugestões de evolução

- Tamanho mínimo para abrir a LP: a foto de hero pode passar por `vite-plugin-imagemin`
  para gerar AVIF/WebP.
- Trocar a tag `<img>` por `<picture>` com `srcset` responsivo (1x/2x).
- Adicionar `src/data/testimonials.ts` com depoimentos reais (quando houver
  autorização) e uma nova seção `Depoimentos`.
- Integrar formulário de contato com serviço (ex.: Resend, Formspree) — o layout de
  `Contato.tsx` já isola os canais.
- Adicionar `manifest.webmanifest` para PWA básico.

## Checklists

Ver `AGENTS.md` para o checklist detalhado de Acessibilidade, SEO, Performance e
validação Playwright executada nesta entrega.
