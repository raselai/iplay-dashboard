# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

iPlay A.I. Creations Dashboard — a React-based AI content creation dashboard with a dark glassmorphism UI. Currently a frontend-only implementation with mock data, ready for backend integration.

## Commands

- `npm run dev` — Start Vite dev server with HMR
- `npm run build` — Production build to dist/
- `npm run lint` — ESLint (flat config, v9)
- `npm run preview` — Preview production build locally

## Tech Stack

- React 19, Vite 7, JavaScript (JSX, no TypeScript)
- Tailwind CSS 4.2 via `@tailwindcss/vite` plugin (theme defined in `src/index.css` `@theme` block)
- Lucide React for icons
- No router, no state management library, no API client yet

## Architecture

**Layout:** Fixed 3-column layout in `App.jsx` — Sidebar (240px) | Main Content (flex) | RightPanel (320px). Desktop-first, not mobile-responsive (per PRD).

**Component structure** (`src/components/`):
- `Sidebar.jsx` — Navigation with logo, menu items, user info
- `TopTabs.jsx` — Tab bar with credits display
- `CreateContent.jsx` — Prompt input, toggles, generate button (left column)
- `GenerateButton.jsx` — Animated gradient CTA button
- `PreviewPanel.jsx` — Content preview area with hover overlay controls
- `ThumbnailStrip.jsx` — Horizontal thumbnail selector below preview
- `CreationHistory.jsx` — Past generations list (left column)
- `RightPanel.jsx` — Social media, captions, scheduling tools (right column)

All state is component-local via `useState`. No global state or context.

## Styling Conventions

Custom CSS utility classes in `src/index.css`: `.glass`, `.glass-strong`, `.gradient-accent`, `.gradient-accent-text`, `.neon-glow`, `.neon-glow-sm`, `.thumb-glow`. Custom color tokens use `--color-dark-*`, `--color-violet-*`, `--color-accent-*` naming.

## Design Reference

`PRD.md` contains the full product requirements document with exact design specifications (colors, typography, spacing, component behavior). Consult it when implementing new UI features.
