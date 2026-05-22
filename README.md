# Mwebchat — Landing Page

> Site oficial da **Mwebchat** — criação de sites, landing pages e portfólios profissionais, mais nossa plataforma de multiatendimento.

Construído em **Next.js 15+ (App Router)** com **TypeScript** estrito, React Server Components e CSS-puro com tokens semânticos. Sem dependência de Tailwind, UI-kits ou frameworks de design — todo o visual vive em `globals.css`, fácil de auditar e estender.

---

## ✨ Sobre a marca

A Mwebchat oferece dois produtos complementares:

1. **Criação de sites** — landing pages, sites institucionais e portfólios online (este projeto é a landing).
2. **Plataforma de atendimento** — multiatendimento via WhatsApp, Instagram, Facebook e mais, no mesmo painel.

A landing prioriza credibilidade, transparência de preço e um CTA único: **falar no WhatsApp**.

---

## 🧱 Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 15.1 (App Router) |
| Linguagem | TypeScript 5.7 (strict) |
| UI | React 19 Server + Client Components |
| Estilos | CSS puro com custom properties + dark mode via `html.theme-dark` |
| Tipografia | Sora + Inter + Plus Jakarta Sans + Space Grotesk (Google Fonts) |
| Ícones | SVG inline (`src/components/Icons.tsx`) |
| Imagens | `next/image` com formatos AVIF/WebP automáticos |
| Linting | ESLint 9 (`next/core-web-vitals` + `next/typescript`) |
| Deploy alvo | Vercel (qualquer host Node 20+ serve) |

---

## 🚀 Começando

### Pré-requisitos

- **Node.js 20+**
- **npm 10+**, **pnpm** ou **yarn**

### Instalação

```bash
# clone, entre na pasta e instale
git clone <repo-url> mwebchat-landing
cd mwebchat-landing
npm install
```

### Variáveis de ambiente

Copie o exemplo e preencha:

```bash
cp .env.example .env.local
```

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp em E.164 sem `+` (ex: `5511999999999`) |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | Handle do Instagram, sem `@` |
| `NEXT_PUBLIC_CONTACT_EMAIL`   | Email de contato exibido no rodapé |
| `NEXT_PUBLIC_SITE_URL`        | URL canônica para metadata e Open Graph |

### Rodando

```bash
npm run dev       # http://localhost:3000  — modo desenvolvimento
npm run build     # build de produção
npm run start     # serve o build
npm run lint      # ESLint
npm run typecheck # tsc --noEmit
```

---

## 🗂️ Estrutura

```
nextjs/
├─ public/
│  ├─ favicon.ico, favicon.png
│  ├─ mascot.png                       ← mascote (robô laranja)
│  ├─ platform-atendimentos.png        ← screenshot da plataforma
│  └─ platform-home.png
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                    ← <html>, metadata, ThemeProvider
│  │  ├─ page.tsx                      ← composição das seções
│  │  ├─ globals.css                   ← tokens + estilos
│  │  └─ icon.png                      ← favicon servido pelo App Router
│  ├─ components/
│  │  ├─ Navbar.tsx                    [client]
│  │  ├─ Hero.tsx
│  │  ├─ TrustStrip.tsx
│  │  ├─ Why.tsx                       ← "Por que ter um site profissional"
│  │  ├─ How.tsx                       ← "Como funciona" (4 passos)
│  │  ├─ Platform.tsx                  ← Showcase da plataforma + capacidades
│  │  ├─ Pricing.tsx                   ← 3 planos
│  │  ├─ FAQ.tsx                       [client] ← acordeão
│  │  ├─ FinalCTA.tsx
│  │  ├─ Footer.tsx
│  │  ├─ FloatingWhatsApp.tsx
│  │  ├─ ThemeProvider.tsx             [client] ← dark mode + localStorage
│  │  ├─ RevealOnScroll.tsx            [client] ← anima `.reveal` ao scroll
│  │  ├─ Mascot.tsx
│  │  └─ Icons.tsx                     ← SVG inline (zero deps)
│  └─ lib/
│     └─ site.ts                       ← constantes (brand, links, NAV)
├─ next.config.ts
├─ tsconfig.json
├─ eslint.config.mjs
├─ package.json
└─ .env.example
```

---

## 🎨 Design system

Tokens vivem em `:root` e em `html.theme-dark` no `globals.css`:

```css
--mw-orange      #FF6A1A   /* brand primária */
--mw-orange-100  #FFE4D1   /* tints suaves */
--mw-cream       #FFF6EE   /* fundo claro */
--mw-navy        #1B2A4E   /* CTA escuro / contraste */
--mw-ink         #161018   /* texto principal */
--mw-bg / surface / line / shadow-*   /* superfícies, divisórias, sombras */
--r-xs..r-2xl                          /* raios 8..44 px */
--font-display / --font-body / --font-mono
--grad-intensity                       /* 0..1.6 multiplicador do gradiente */
```

**Adicionar uma nova seção?** Importe os tokens no CSS, use a estrutura `<section class="s" id="..."><div class="wrap">…</div></section>` e os utilitários `.s-head`, `.eyebrow`, `.btn-*`. Não introduza cores fora da paleta.

**Dark mode** é controlado por `ThemeProvider` adicionando/removendo `.theme-dark` em `<html>`. Persiste em `localStorage` e respeita `prefers-color-scheme` na primeira visita.

---

## 📐 Componentes-chave

### `Hero.tsx`
Layout grid em 2 colunas: copy à esquerda + mascote em um "blob" radial à direita. Otimizado para FCP — a imagem do mascote usa `priority`. Área do mascote intencionalmente limpa, reservada para o personagem custom da marca.

### `Platform.tsx`
Dois mockups de browser lado-a-lado mostrando a plataforma (Atendimentos + Home). As conversas na tela de Atendimentos são **borradas via `backdrop-filter: blur()`** sobre a coluna da lista de tickets — preserva a estética do produto sem expor dados de cliente. Abaixo, 5 cards de capacidades (multiatendimento, omnichannel, chatbot, dashboard, automação).

### `Pricing.tsx`
3 planos: **Landing Page** (a partir de R$ 800), **Site Profissional com Portfólio** (a partir de R$ 1.500) e **Sob medida** (a partir de R$ 5k). Hospedagem e manutenção são cobradas via orçamento separado. Para alterar valores, edite o JSX diretamente — sem CMS.

### `ThemeProvider.tsx`
Provider client que:
1. Lê preferência de `localStorage` (`mwebchat:theme`) ou do `prefers-color-scheme`.
2. Aplica/remove `theme-dark` em `<html>`.
3. Expõe `useTheme()` para qualquer componente client.

### `RevealOnScroll.tsx`
Adiciona `.in` em qualquer elemento `.reveal` quando entra no viewport (via `IntersectionObserver`). Animação cuida-se sozinha no CSS. Fallback: se `IntersectionObserver` não existir, marca tudo como `in` na hora.

---

## 🚢 Deploy

### Vercel (recomendado)

```bash
npm i -g vercel
vercel
```

Configure as variáveis de ambiente listadas acima no painel da Vercel. O domínio customizado (`mwebchat.com.br`) é apontado via DNS.

### Outras opções
- **Render**, **Fly.io**, **AWS Amplify** — qualquer plataforma com Node 20.
- **Self-hosted**: `npm run build && npm run start` atrás de um Nginx/Caddy com TLS.

---

## ⚡ Performance

Targets do Lighthouse (mobile, 4G):
- **Performance**: ≥ 95
- **Acessibilidade**: ≥ 95
- **Best Practices**: 100
- **SEO**: 100

Boas práticas embutidas:
- `next/image` com `sizes` corretos e formatos modernos
- Fontes via `@import` do Google Fonts (substituir por `next/font` quando estabilizar)
- Zero JS no above-the-fold (apenas `Navbar` + `Hero` SSR; interatividade carrega depois)
- `prefers-reduced-motion` honrado em todas as animações

---

## 🔐 LGPD & privacidade

- Screenshots da plataforma exibem a lista de conversas **borrada por CSS** — nenhum dado real chega ao cliente.
- Nenhum cookie de terceiros sem consentimento explícito.
- Pixels (Meta/Google) só após botão de aceite — adicione um banner antes de ativar.

---

## 🛣️ Roadmap

- [ ] Migrar fontes para `next/font` (eliminar `@import` runtime)
- [ ] Adicionar página `/portfolio/[slug]` com case studies completos
- [ ] Blog com MDX em `/blog`
- [ ] Banner de consentimento de cookies
- [ ] Schema.org `Organization` + `Service` em JSON-LD no `layout.tsx`
- [ ] Form de contato com server action + reCAPTCHA invisível

---

## 📄 Licença

Copyright © Mwebchat. Todos os direitos reservados.
Este código é de uso interno da Mwebchat e não está licenciado para reuso público.

---

**Contato técnico:** contato@mwebchat.com.br
