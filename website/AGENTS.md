# AGENTS.md — Giórgia Ghinato Landing Page

Instruções de projeto. Antes de abrir PR, rode os comandos abaixo.

## Comandos

```bash
# dentro de website/
npm run lint        # oxlint
npm run build       # typecheck (tsc -b) + bundle de produção (vite build)
npm run preview     # serve o dist/ local
npm run dev         # dev server com HMR
```

Se adicionar uma nova seção:

1. Crie `src/components/sections/<Nome>.tsx` exportando um componente nomeado.
2. Em `src/types/index.ts`, adicione o `id` a `SectionId` se for linkável.
3. Em `src/data/navigation.ts`, registre o item de menu (se aplicável).
4. Em `src/App.tsx`, faça `lazy(() => …)` + `<Suspense fallback={…}>`.
5. Mantenha a copy baseada em dado — nunca invente números.

## Convenções de código

- TypeScript rigoroso. **Proibido `any`.**
- componentes pequenos, dados em `src/data/`, tipos em `src/types/`.
- Imports por alias `@/`.
- Microinterações via `framer-motion`, sempre respeitando `prefers-reduced-motion`
  (hook `usePrefersReducedMotion`).
- Sem emojis no código.

---

## Checklist de Acessibilidade (WCAG AA)

- [x] `<html lang="pt-BR">` no `index.html` (também reforçado por Helmet).
- [x] Skip link "Pular para o conteúdo" antes do header.
- [x] `<main id="main" tabindex="-1">` como alvo do skip link.
- [x] Landmarks semânticos: `header[role=banner]`, `main`, `footer[role=contentinfo]`,
      `nav` com `aria-label`, `section` com `aria-label`.
- [x] Hierarquia de headings: 1× `<h1>`, `<h2>` por seção, `<h3>` para itens filhos.
- [x] `<ol>` na trajetória e `<ul>` na lista de clientes.
- [x] `aria-current="true"` no item de menu ativo (scroll-spy).
- [x] `aria-expanded` e `aria-controls` no botão de menu mobile.
- [x] `aria-label` em todos os links/botões com texto ambíguo (E-mail, LinkedIn, Ver trajetória).
- [x] Imagem da hero com `alt` descritivo e informativo.
- [x] `prefers-reduced-motion` desativa animações (CSS + Framer Motion).
- [x] Focus visível (`:focus-visible` com `outline-offset`).
- [x] Contraste validado por avaliação programática:
      - ink on canvas: 15.84:1
      - ink-mute on canvas: 5.39:1
      - champagne on graphite: 6.72:1
      - canvas/80 on graphite: 9.19:1
      - ink on canvas-deep: 14.29:1
      (todos ≥ 4.5:1, acima do mínimo AA para texto normal)

## Checklist de SEO

- [x] `<title>` único e descritivo no formato `Nome — Cargo`.
- [x] `<meta name="description">` com mamt apta a SERP.
- [x] `<link rel="canonical">`.
- [x] Open Graph completo: `og:type=profile`, `og:title`, `og:description`,
      `og:url`, `og:image`, `og:locale=pt_BR`, `og:site_name`.
- [x] Twitter Cards: `summary_large_image` com título, descrição e imagem.
- [x] `<meta name="robots" content="index, follow">`.
- [x] `<meta name="theme-color">`.
- [x] JSON-LD `Person` com `jobTitle`, `address`, `knowsAbout`, `worksFor`, `image`.
- [x] `public/robots.txt` com referência ao sitemap.
- [x] `public/sitemap.xml` com a URL raiz.
- [x] `<html lang="pt-BR">` e cópia em pt-BR.
- [x] URL canônica configurável em `src/data/site.ts`.

## Checklist de Performance

- [x] Code splitting por rota-seção via `React.lazy` + `Suspense` (Trajetória,
      Resultados, Clientes, Formação, Contato).
- [x] `framer-motion` em chunk manual isolado.
- [x] `<img>` da hero com `fetchpriority="high"` e `decoding="async"`.
- [x] `width`/`height` explícitos no `<img>` → sem CLS.
- [x] `<link rel="preload" as="image">` para a foto da hero.
- [x] Fonts Google com `preconnect` + `preload` + `display=swap`.
- [x] CSS de produção minificado: 26.91 kB (5.78 kB gzip).
- [x] JS total gzip ~116 kB; primeiro parse caminho crítico < 70 kB gzip.
- [x] `prefers-reduced-motion` desativa transições (CPU/GPU poupado).
- [x] Sem TLS, sem jQuery, sem dependências desnecessárias.
- [x] `vite preview` roda sem erros; build sem warnings de CSS.

## Checklist Playwright — validação executada

Validado com o `@playwright/mcp` em `http://localhost:4174/` (build de produção).

### Desktop — 1440 × 900
- [x] Página carrega; título correto `Giórgia Ghinato — Executiva de Mídia …`.
- [x] `<html lang=pt-BR>`, 1× `<h1>`, 8× `<h2>`.
- [x] Skip link presente; `<main tabindex=-1>`.
- [x] Sem overflow horizontal (scrollWidth 1440 == clientWidth 1440).
- [x] 7/7 seções presentes: sobre, especialidades, trajetoria, resultados,
      clientes, formacao, contato.
- [x] Hero `<img>` com `fetchpriority=high`, `decoding=async`, `alt` descritivo.
- [x] Meta tags: description, og:title, og:image, canonical; JSON-LD `Person`.
- [x] Sem mensagens console (errors/warnings: 0).

### Mobile — 375 × 812 (iPhone 12/13)
- [x] Sem overflow horizontal.
- [x] H1 em 36px, H2 em 30px, H3 em 20px — hierarquia dentro do viewport.
- [x] Nenhum heading/paragrafo/saída extendendo além da borda direita.
- [x] Faixa do hero empilha verticalmente (`flex-direction: column`).

### Mobile — 320 × 568 (menor breakpoint)
- [x] Sem overflow horizontal; sem texto escapando do viewport.
- [x] Faixa do hero em coluna, com largura interna ~257px.

### Menu mobile
- [x] Botão hamburger visível abaixo de 768px; `aria-controls="mobile-menu"`.
- [x] Ao clicar: `aria-expanded="true"`, menu visível, 7 links internos.
- [x] Ao clicar num item: menu fecha e faz `scrollIntoView` suave até a seção.

### Tablet — 768 × 1024
- [x] Sem overflow; nav desktop visível; hamburger hidden.
- [x] Breakpoint `md` trocando exatamente em 768px.

### Desktop wide — 1920 × 1080
- [x] Sem overflow; container editorial limitado a 1280px.
- [x] H1 escala para 96px (xl tier) sem vazar.
- [x] Fundo e texto do hero preservam contraste.

### Movimento
- [x] `prefers-reduced-motion` respeitado (hook `usePrefersReducedMotion` em
      `Hero`, `Reveal`, `Stagger`, `Contato`).
- [x] Animações Framer Motion somente após carga, sem `bounce`, sem spring.

## Notas pós-build

Tamanho do bundle (gzip):
- `dist/index.html`: 0.66 kB
- `dist/assets/*.css`: 5.78 kB
- `dist/assets/index-*.js` (caminho crítico): 69.28 kB
- `dist/assets/framer-motion-*.js`: 41.93 kB (carregado sob demanda)
- Seções lazy: 0.88 — 1.55 kB cada

Resultado: ao carregar a landing pela primeira vez, o browser recebe ~76 kB gzip
de JS + ~6 kB de CSS — banda compatível com 3G lento.
