# CLAUDE.md — NextOP Documentation Website

Guidance for working in this repo. **Read [DOCS.md](DOCS.md) first** — it is the single source of
truth for all documentation content. This file describes how we turn that content into a versioned
docs site.

## 1. What we are building

A documentation website for **NextOP** (the "fullstack React framework for the desktop": Next.js +
Electron). The site's architecture is modeled on
[`FlyingTurkman/use-search-query-web`](https://github.com/FlyingTurkman/use-search-query-web):
**version-prefixed routing + MDX content selected per version**, rendered inside a shadcn sidebar
shell. All content comes from [DOCS.md](DOCS.md).

The user has already prepared the **shadcn theme** (`app/globals.css`, `components.json`). We only
add the components we need — we do **not** change the theme tokens.

## 2. Architecture (mirrors the reference repo)

### Version-prefixed routing
Every docs page lives under a `[versionPath]` segment (e.g. `/1-0-0/docs/use-fs`).

```
app/
  layout.tsx                      ← <html>/<body>, fonts, providers, metadata (no sidebar)
  page.tsx                        ← marketing landing page (bento/hero, no sidebar)
  [versionPath]/
    layout.tsx                    ← validates version → docs shell: Sidebar + MainMenu
    page.tsx                      ← version overview ("What is NextOP")
    how-to-install/page.tsx       ← getting started / install
    docs/
      page.tsx                    ← docs index
      [docPath]/page.tsx          ← renders the MDX for (version, docPath)
    guides/
      page.tsx
      [guidePath]/page.tsx        ← renders the MDX for (version, guidePath)
```

- `app/page.tsx` is the **landing page** (see §5). The reference redirects home→latest version; we
  instead keep a marketing landing and link "Docs" to the latest version.
- `[versionPath]/layout.tsx` validates the version via `isValidVersion`; invalid → redirect to
  latest. It hosts `SidebarProvider`, `LayoutSidebar`, and `MainMenu`.

### Versions: source of truth
`lib/src/versions.ts` exports `versions: Version[]` plus `getLatestVersion`, `isValidVersion`,
`getVersionByVersionPath`. `Version = { id: number; name: string; path: string }` (in `types.d.ts`).

NextOP is on the **`1.0.0`** line (per DOCS.md §intro), so we seed a single version:
`{ id: 0, name: '1.0.0', path: '1-0-0' }`. The infrastructure supports adding more later with zero
structural change — that is the whole point of copying this architecture.

### Content = MDX, mapped per version
Doc bodies are `.mdx` files under `components/docs/<slug>/*.mdx` and
`components/guides/<slug>/*.mdx`. Registry files in `lib/src/` map a `docPath`/`guidePath` →
the component to render for a given `versionId`:

```ts
// lib/src/docs.ts
export const docs = [{ docPath: 'use-fs', docPages: useFsDocs }, ...]
export function getDocPage(versionId, docPath) { /* find doc, then docPage whose versionId.includes(versionId) */ }
```

Each `*Docs.ts` entry: `{ versionId: number[], component: <imported MDX> }`. Because content is keyed
by `versionId`, a future version can ship a different MDX for the same slug. For now every entry
targets `versionId: [0]`.

### MDX wiring
- `next.config.ts` wraps config with `@next/mdx`; `pageExtensions` includes `md`/`mdx`.
- `mdx-components.tsx` maps `code`/`pre`/`h1`/`a`/tables to our shadcn-styled components.
- Code blocks highlighted with `prism-react-renderer` (as in the reference `components/ui/code.tsx`),
  themed to match the dark UI.

## 3. Sidebar / navigation map

`components/layout/LayoutSidebar.tsx` (client) — version-selector `DropdownMenu` in the header
(switch = `router.push(pathname.replace(version.path, next.path))`), then grouped links built from
`/${version.path}/...`. Proposed groups derived from DOCS.md:

- **Getting Started** → Introduction (`/[v]`), Install (`/[v]/how-to-install`), CLI
- **Core Concepts** → Architecture, Security Model, Monorepo Layout
- **Hooks** → useFs, useWindow, useNotification, useClipboard, useShell, useSecureStore, useMenu
- **Components** → `<Link>`, `<VirtualList>`
- **Reference** → registerNextOP, Package Exports, IPC Channels, `window.desktop` typing, FAQ

`components/layout/MainMenu.tsx` (client) — sticky top bar: brand → home, GitHub
(`github.com/FlyingTurkman/nextop-app`), and a "Docs" link, using react-icons.

## 4. Content plan (DOCS.md → pages)

Each becomes one MDX file. Source section in parentheses.

| Slug / route | Source (DOCS.md §) |
|---|---|
| Introduction (`/[v]`) | §1 What is NextOP |
| `how-to-install` | §4 Getting started |
| `docs/cli` | §5 CLI |
| `docs/architecture` | §2 Architecture |
| `docs/security` | §10 Security model |
| `docs/monorepo` | §3 Monorepo layout |
| `docs/register-nextop` | §6 registerNextOP |
| `docs/use-fs` | §7 useFs |
| `docs/use-window` | §7 useWindow |
| `docs/use-notification` | §7 useNotification |
| `docs/use-clipboard` | §7 useClipboard |
| `docs/use-shell` | §7 useShell |
| `docs/use-secure-store` | §7 useSecureStore |
| `docs/use-menu` | §7 useMenu |
| `docs/link` | §8 `<Link>` |
| `docs/virtual-list` | §8 `<VirtualList>` |
| `docs/exports` | §9 Package subpath exports |
| `docs/ipc` | §11 IPC channel reference |
| `docs/window-desktop` | §12 `window.desktop` typing |
| `docs/faq` | §13 FAQ / gotchas |

(Guides section can be added later; DOCS.md is reference-style, so the first pass is docs-only. The
`guides/` routes are scaffolded but optional.)

## 5. Landing page (`app/page.tsx`)

Adopts the hero + bento-grid design the user supplied, with these adaptations:
- **react-icons instead of inline `<svg>`** (e.g. `react-icons/fi` or `react-icons/lu`) — explicit
  user requirement.
- `Link` is **`next/link`** (this is a website, not a NextOP app — the example's `nextop-app/link`
  does not apply here).
- The example's orange `accent` maps to the theme's **`primary`** token (the prepared theme defines
  `--primary` as the NextOP orange `oklch(0.553 0.195 38.402)`; `--accent` is muted gray). Use
  `bg-primary` / `text-primary` for the brand-orange touches.
- Reuse shadcn primitives (`Card`/`Badge`) where natural; keep the `backdrop`/`dots`/`tile` styling
  via small additions to `globals.css` (without touching theme tokens).
- Buttons "Star on GitHub" → `github.com/FlyingTurkman/nextop-app`, "Docs" → `/1-0-0`.

## 6. Conventions

- **Icons: `react-icons` only.** No inline `<svg>` in components/pages. (`lucide-react` is installed
  but we standardize on react-icons to match the reference + the user's instruction.)
- **shadcn:** add components as needed via the CLI/registry; never edit theme tokens in
  `globals.css`. Components land in `components/ui/`. The user's chosen style is `radix-vega`,
  baseColor `zinc`.
- **Dark mode:** the reference is dark-only (`dark` class on `<body>`). Match that.
- **Imports:** path alias `@/*`. Server Components by default; `'use client'` only where needed
  (sidebar, menu, version switcher).
- **Routing helpers** live in `lib/src/`; types in root `types.d.ts`.

## 7. Dependencies to add

- `react-icons` — icons
- `@next/mdx @mdx-js/loader @mdx-js/react @types/mdx` — MDX pages
- `prism-react-renderer` — code highlighting in MDX
- shadcn components: `sidebar`, `separator`, `dropdown-menu`, `tooltip`, `sheet`, `skeleton`,
  `label`, `select`, `table`, `card`, `badge` (plus existing `button`). `hooks/use-mobile.ts` comes
  with `sidebar`.

## 8. Build order (after approval)

1. Install deps + add shadcn components.
2. MDX config: `next.config.ts`, `mdx-components.tsx`, `components/ui/{code,pre,h1,table}.tsx`.
3. `types.d.ts` + `lib/src/versions.ts`.
4. Root `app/layout.tsx` (fonts/providers/metadata) + landing `app/page.tsx`.
5. `[versionPath]/layout.tsx`, `LayoutSidebar`, `MainMenu`.
6. Registry files in `lib/src/` + the dynamic doc/guide pages.
7. Author all MDX content from DOCS.md (§4 table).
8. `npm run build` / `npm run dev` to verify.

---

**Status: awaiting user approval of this plan before building.**
