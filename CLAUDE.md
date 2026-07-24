# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Memory Mosaic is a frontend-only React/TypeScript prototype for an app where friends record one moment of their day about a rotating "hero" of the day, and everyone's submissions are revealed together as a photo mosaic at 11pm. It originated as a Figma Make export (see `vite.config.ts`'s `figma:asset/` resolver and `ATTRIBUTIONS.md`) and has no backend — all state is either hardcoded mock data or `localStorage`. UI text/content is in Korean.

## Commands

```bash
npm install       # install deps
npm run dev       # start Vite dev server
npm run build     # tsc --noEmit type check, then production build
npm run typecheck # tsc --noEmit only
npm run preview   # preview the production build
```

There is no test runner or lint script configured in this repo.

## Architecture

**Single global context, no routing.** `src/context/AppContext.tsx` (`AppProvider`) is the app's entire state/data layer — it owns the clock, derives the day's "hero" member, computes reveal/countdown state, reads/writes submissions, and exposes everything through one `useApp()` hook. There is no router; `src/app/App.tsx` just switches which feature screen renders based on a `tab` state (`"today" | "record" | "reveal" | "group"`), and all four screens are siblings mounted inside `PhoneFrame` (`src/app/layouts/PhoneFrame.tsx`), which renders the phone-shaped shell and bottom tab bar.

**Data flow for a day:**
1. `src/data/mock.ts` defines the 5 fixed `MEMBERS` (one flagged `isMe: true`) and `WEEKLY_ROTATION` (who is the "hero" each weekday).
2. `src/lib/schedule.ts` maps `Date` → hero member (`getHeroForDate`) and builds the week view (`buildWeekSchedule`).
3. `src/lib/countdown.ts` / `src/lib/date.ts` handle the fixed 23:00 daily reveal time, countdown math, and Korean date formatting.
4. `src/lib/storage.ts` persists the current user's own submission per day to `localStorage` (key `memory-mosaic-state`) and derives the day-streak from consecutive submission dates. Friends' submissions are never real — they're simulated via `DEMO_FRIEND_STATUSES`/`DEMO_MOSAIC_ENTRIES` in mock data, since there's no backend.
5. `src/lib/mosaic.ts` merges demo friend tiles with the real user submission into the tile grid rendered by `RevealScreen`.
6. A submission is one-shot: once a user submits for `todayKey`, `RecordScreen` and `AppContext` block further edits (no update/delete path exists by design).

**Dev override system.** `AppContext` conditionally exposes a `dev` object (only when `import.meta.env.DEV`) that lets you override "now", the persona you're viewing as, the hero, reveal lock state, submission state, friend completion count, and streak — see `src/lib/dev.ts` (presets like `before-reveal`, `after-reveal`, `high-streak`) and `src/types/dev.ts`. `DevPanel` (`src/components/dev/DevPanel.tsx`) is the floating "DEV" button UI for this, rendered unconditionally in `App.tsx` but self-hides via `useDev`/`dev` being `null` in production builds. When adding new simulate-able state, extend `DevOverrides`, `DEFAULT_DEV_OVERRIDES`, and wire it through `AppContext` the same way as existing overrides.

**Styling.** Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` — theme tokens live in `src/styles/theme.css` as CSS custom properties consumed through `@theme inline`). Screens mix Tailwind utility classes with inline `style` objects for per-member dynamic colors (each `Member` carries its own `bg`/`accent` hex values used throughout).

**Path alias:** `@/*` → `src/*` (configured in both `tsconfig.json` and `vite.config.ts`).

**Asset imports:** `figma:asset/<filename>` import specifiers resolve to `src/assets/<filename>` via a custom Vite plugin (`figmaAssetResolver` in `vite.config.ts`) — a holdover from the Figma Make export pipeline. Don't remove the `react()`/`tailwindcss()` Vite plugins even if they look unused, per the comment in `vite.config.ts`.

## Adding a new feature screen

Follow the existing pattern in `src/features/<name>/<Name>Screen.tsx`: a single default-exported component that reads everything it needs from `useApp()`, takes navigation callbacks as props (not its own router), and is wired into the `tab` switch in `src/app/App.tsx` plus `TABS` in `src/data/mock.ts`.
