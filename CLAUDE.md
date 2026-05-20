# 📚 Claude Code Learning Webapp

@AGENTS.md

> Reads in this order: `~/.claude/CLAUDE.md` (global) → `../CLAUDE.md` (workspace) → **this file**.
> Public-facing single-page learning guide for Claude Code beginners.

---

## 🎯 Purpose

A bilingual (Thai / English) static guide that teaches absolute beginners:
- What Claude Code is
- How to install and start using it
- Workflows for effective use (save time + tokens)
- What to learn next

Audience: non-coders and new coders. Target tone: friendly, with analogies, never assumes prior knowledge.

---

## 🛠 Tech Stack (with rationale)

| Layer | Choice | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | SEO-friendly, fastest deploy to Vercel, latest features |
| **Language** | TypeScript | Type safety (per Global rule) |
| **Styling** | TailwindCSS v4 | CSS-first config, no `tailwind.config.js` needed |
| **Icons** | lucide-react | Tree-shakeable, consistent style |
| **i18n** | Custom (React Context + translations object) | Simpler than `next-intl` for a single page; no URL routing needed |
| **Deploy** | Vercel + GitHub | Auto-deploy on push, free tier covers this project |

**Skipped:** `shadcn/ui` — Tailwind v4 support is still maturing, and this guide doesn't need complex components.

---

## 📂 Folder Structure (feature-based)

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (HTML, fonts, providers)
│   ├── page.tsx            ← Single page composition
│   └── globals.css         ← Tailwind v4 import + theme tokens
├── features/
│   ├── intro/              ← Hero section
│   ├── what-is-it/         ← Section 2
│   ├── capabilities/       ← Section 3
│   ├── ways-to-use/        ← Section 4
│   ├── installation/       ← Section 5
│   ├── first-steps/        ← Section 6
│   ├── power-ups/          ← Section 7
│   ├── workflow/           ← Section 8
│   ├── token-saving/       ← Section 9
│   └── learn-next/         ← Section 10
├── components/
│   ├── LanguageToggle.tsx  ← Switch th ↔ en
│   ├── Sidebar.tsx         ← Sticky nav
│   ├── SectionCard.tsx     ← Shared card wrapper
│   └── CodeBlock.tsx       ← Code snippets with copy
└── lib/
    ├── translations.ts     ← All Thai + English text
    ├── i18n-context.tsx    ← Language provider + hook
    └── sections.ts         ← Section metadata (ids, titles)
```

---

## 🌐 i18n Approach (simple)

- **No URL prefix** — same URL serves both languages (`/`)
- **State stored in localStorage** — `lang` key, default `th`
- **One translations file** with shape `{ sectionKey: { th: '...', en: '...' } }`
- **React Context** exposes `lang` + `setLang` to all components
- **No SSR-flash** — use `suppressHydrationWarning` or read on mount

---

## 📝 Content Rules

- Every section must have **both Thai and English** versions
- Code examples and commands stay in English (universal)
- Use analogies (per Global mentorship rule)
- Each section: brief intro → details → "key takeaway" callout

---

## 🚀 Deploy Workflow

1. `npm run build` locally to catch errors
2. `git push origin main` → Vercel auto-deploys
3. Production URL: `webapp-claude-<random>.vercel.app` (custom domain later if needed)

---

## 📌 Project-specific Notes

- **Always check `AGENTS.md`** first — Next.js auto-updates it with version warnings
- **Read `node_modules/next/dist/docs/`** when uncertain about App Router conventions
- **Run `npm run dev`** through PATH-prefixed shell: `export PATH="$HOME/.nvm/versions/node/v24.15.0/bin:$PATH"` (user's nvm isn't loaded automatically)
- **No tests yet** — content site, manual review is fine for v1
