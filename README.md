# SJ Salg og Service Website Prototype

This repository contains the first visual prototype for the SJ Salg og Service website.

The goal of this iteration is to validate brand direction, visual language, and content tone before choosing a long-term implementation path.

## Current Status

- Project type: Static HTML prototype
- Primary artifact: [design/code.html](design/code.html)
- Source of truth for design: colors, typography, layout rhythm, and interaction style in the prototype file

## Visual Direction

- Dark visual base with neon-yellow accent (brand primary color #f0f000)
- Manrope typography with bold and italic headline style
- Danish-first copy and labels for a professional, trust-building mechanic audience
- Tailwind utility-first approach in the current prototype

## Repository Structure

- [design/](design/): static prototype assets
- [design/code.html](design/code.html): current page prototype
- [.github/copilot-instructions.md](.github/copilot-instructions.md): workspace AI instructions and project conventions

## Local Preview

No build setup is required for the current prototype.

Open [design/code.html](design/code.html) directly in a browser to review the design.

## Build and Test

Wrangler is initialized for local development and deployment.

Run:

- `npm install`
- `npm run dev`
- `npm run check`
- `npm run deploy`

There is currently no automated test suite in this repository.

If framework tooling is introduced (for example React), add minimal scripts and docs for:

- install
- local dev
- build
- test (if tests exist)

## Deployment Direction

This prototype iteration is intended for frequent publishing.

- Static assets are planned to be served via CloudFront
- Wrangler Workers are used for upload and publish workflows

Use `npm run deploy` to publish the Worker.

## Next Evolution

Expected next step is one of:

- Continued plain HTML implementation
- Migration to React
- Another frontend architecture backed by a CMS

Keep a clean separation between presentation, content source, and deployment configuration to make migration straightforward.
