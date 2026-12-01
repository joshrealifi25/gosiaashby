<!-- AUTO-GENERATED from AGENTS.md — do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Gosia Ashby — Agent Website

## What This Is
Gosia Ashby's real estate website, built from Josh's solo-agent template
(the Jamie Tian site, itself forked from the RealiFi Realty brokerage site). One codebase, config-driven: every agent-specific fact lives
in `src/config/agent.ts` plus env vars. To spin up a site for a new agent,
edit that one file, swap the assets in `public/images/agent/`, set env vars,
deploy. **No other source file should hard-code the agent's identity.**

Full architecture and reuse playbook: `docs/agent-site-template-plan.md`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **Styling:** Tailwind CSS v4, framer-motion, custom `rf-*` utility classes in `globals.css`
- **Data:** Trestle (CoreLogic) RESO Web API (CRMLS IDX feed) in `src/lib/trestle.ts` — server-side filter on the agent's MLS member id / DRE / name across list, co-list, buyer and co-buyer sides, re-checked in memory by MLS id or DRE digits
- **Email:** Resend via `src/lib/alert-email.ts` (contact-form leads only)
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Architecture Rules
- `src/config/agent.ts` is the single source of truth for identity, stats,
  markets, brokerage compliance info, and branding. `src/lib/constants.ts`
  derives `SITE` from it; components read `SITE`/`AGENT`, never literals.
- MLS scoping: `getActiveListings` keeps only the agent's list side;
  `getSoldProperties` keeps closings where the agent held either side
  (representation seller/buyer/both). The server-side filter is only a
  pre-filter; the in-memory re-check (`onListSide` / `onBuyerSide`, MLS id or
  `licenseDigits()`) is what decides attribution. Stats come from
  `getAgentStats()` — never hand-typed numbers.
- Placeholders: anything marked `TODO(confirm)` is a v1 guess awaiting
  Gosia's real details. `grep -rn "TODO(confirm)" src` lists them.
- Compliance: every page footer must show the agent's name + DRE and the
  responsible broker's name + DRE (CA DRE requirement). Don't remove it.
- When no logo is configured, header/footer render the agent name as a text
  wordmark.
- Static data in `src/data/listings.ts` / `sold-properties.ts` is SAMPLE
  data only, shown (with a "preview only" bar) when Trestle isn't configured.
  Once live, errors or empty results never fall back to samples.

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation; mobile-first responsive

## Notes
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to
  regenerate platform-specific instruction files.
