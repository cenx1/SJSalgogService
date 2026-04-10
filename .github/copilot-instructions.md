# Project Guidelines

## Current Scope
- This repository is currently a static prototype for the SJ Salg og Service website.
- The first iteration exists to validate brand direction (colors, typography, tone, layout, and interaction style), not to deliver final production architecture.
- Treat the existing prototype in `design/code.html` as the source of truth for visual direction.

## Architecture
- Current state: one static HTML prototype file in `design/`.
- Likely next state: either plain HTML, a React app, or another frontend connected to a CMS.
- When implementing new code, preserve a clean separation between:
  - presentation layer (design system and UI components)
  - content/data source (hardcoded content now, CMS-backed content later)
  - deployment configuration (infrastructure scripts/config kept separate from UI code)

## Visual And Content Conventions
- Brand and language:
  - Danish-first copy and labels unless a task explicitly introduces localization support.
  - Tone should feel professional, precise, and trust-building for an auto repair/mechanic audience.
- Design direction from the prototype:
  - dark base with neon-yellow accent (`#f0f000`) and high contrast hierarchy.
  - Manrope typography and bold/italic headline style.
  - Tailwind utility-first styling approach (if moving to React, keep token names and visual hierarchy consistent).
- Do not replace the visual identity with generic defaults. Preserve and extend the existing brand system.

## Build And Test
- There is currently no build toolchain or automated test suite in this repo.
- If introducing a framework/tooling, also add the minimum scripts and docs needed for agents to run safely:
  - install command
  - local dev command
  - build command
  - test command (if tests exist)
- Keep setup lightweight for prototype iteration speed.

## Deployment
- This iteration is published frequently and should stay easy to redeploy.
- Deployment direction:
  - static site assets served via CloudFront.
  - Wrangler Workers used to upload/publish new versions in this iteration.
- When adding deployment files, prefer explicit, reproducible commands and avoid manual-only steps.

## Working Rules For Agents
- Prefer minimal, incremental changes over broad rewrites.
- Preserve existing naming, color tokens, and visual rhythm unless the task explicitly asks for a redesign.
- For new features, keep content and styles easy to migrate to a CMS-backed implementation.
- If project structure changes significantly (for example, React/CMS adoption), update this file in the same PR.
