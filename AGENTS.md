# AGENTS.md — Farrel R P Portfolio

## Project and authoritative documentation

Personal frontend developer portfolio for recruiters, in Indonesian. Approved planning baseline: v3.1. Design Freeze v2.0 remains in effect. Website target release: v1.0.0, not the documentation version.

Start by reading [docs/README.md](docs/README.md), [master specification](docs/spesifikasi_sistem_desain_portofolio.md), [design finalization](docs/panduan_design_finalization.md), [development roadmap](docs/panduan_development_roadmap.md), [README.md](README.md), and [M01_STATUS.md](M01_STATUS.md). Use the relevant detailed guides indexed in docs/README.md before changing a feature. If documents conflict, report the conflict instead of silently changing an approved decision.

## Architecture and design constraints

- React Router v7 Framework Mode, `ssr: false` with static pre-rendering; React, TypeScript strict, Vite, Tailwind CSS v4 CSS-first, Node.js 24 LTS and npm. Preserve Hybrid Modular Architecture, `~/` alias, local typed content, and explicit public route paths. No runtime SSR, database, CMS, or auth added to V1.
- Preserve Neo-Japanese Midnight Bento / Silent Midnight, Midnight Blue, Cinematic Brush, grid 12/8/4, Cinematic Minimalist Components and Midnight Flow. `app/styles/tokens.css` is the canonical design-token source; consult the approved color, typography, layout, component, motion, and implementation guides. Do not invent new visual rules or substitute the baseline.
- Keep code identifiers in English and visitor-facing copy in Indonesian. Prefer semantic HTML, keyboard access, visible focus, reduced motion and WCAG 2.2 AA target. Decorative artwork supports, rather than obscures, professional content.
- No fictitious projects, unverified skills, or private data in public output. Development fixtures must not ship. Use authorized assets and record licenses in `docs/asset_registry.md`. Do not use draft content as real content.
- Planned contact provider is Formspree. Never expose secrets in `VITE_` variables or frontend bundles. Planned hosting is Cloudflare Workers Static Assets with GitHub Actions and explicit release approval. Preserve the initial asset budget 600 KB and total initial transfer budget 900 KB.

## Current milestone: M07A Tablet and Mobile

The owner directed work to continue and deferred Formspree configuration until after M07. Keep M05 real-project verification and M06 live contact verification open. See M06_STATUS.md for the contact and SEO record and M07A_STATUS.md for responsive work. Git operations are handled by the owner unless help is explicitly requested. Public projects must come exclusively from owner-approved publishedProjects. Review M07A before proceeding to M07B.

The initialization checklist below is retained for reproducible setup and verification.

1. Inspect repository, available Node/npm/Git versions and package manifest; report blockers and proposed M01-only changes.
2. With Node 24 LTS and registry access, install dependencies, resolve genuine compatibility issues within the approved stack, generate and retain the lockfile. Avoid `--force` and `--legacy-peer-deps` as a workaround. Use `npm ci` for subsequent reproducible installations.
3. Verify dev server, run `npm run format`, `npm run check`, and verify static production build/preview. Install Chromium for Playwright and run `npm run test:e2e` where available. Check actual commands, exit codes, outputs, and relevant browser evidence.
4. Update `M01_STATUS.md` with results, changed files, remaining issues, and acceptance criteria. Preserve official planning guides; log any new proposed architecture decisions separately for owner approval.
5. Stop at M01 review. Do not start M02 or claim a milestone is completed until its acceptance criteria are verified and the owner approves moving forward.

## Working agreements

The owner authorized desktop-first execution on 15 December 2026. Focus implementation and milestone reviews in M02–M06 on desktop, using 1440px as the primary reference. Defer tablet/mobile refinement and acceptance checks to M07A, the final development phase before comprehensive M07B QA. On 17 December 2026, the owner limited the active scope to seven main stages and removed the publication stage. Stop after M07B for owner review and further direction; deployment guidance is future reference only. Track deferred checks as unverified. Preserve existing responsive behavior and test evidence. Follow the updated roadmap for the approved sequencing and scope changes.

Keep changes scoped to the current approved milestone. Explain meaningful changes, missing inputs, and verification limits. Do not rewrite the whole project or change the approved stack, design, feature scope, or deployment strategy without owner approval. Use the existing tests, add relevant tests for changed behavior, and record observed evidence rather than invented success. Apply the full QA and release gates from the roadmap when relevant; do not mistake planning checklist approval for actual verification. Keep credentials, remote pushes, account configuration, and production deployments behind explicit owner authorization. Never publish this development starter as the production website.
