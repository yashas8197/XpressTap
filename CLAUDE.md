# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (Next.js dev mode on localhost:3000)
- **Build:** `npm run build` (uses `next build --webpack`)
- **Lint:** `npm run lint` (ESLint 9 flat config)

No test framework is configured.

## Architecture

XpressTap NFC Profile — a client-side-only Next.js 16 app (App Router) for editing and previewing a digital NFC business card. All pages are `"use client"` components; there is no server-side data fetching or API layer.

### Data & Auth

All state is stored in `localStorage` via `lib/storage.ts` (safe wrappers around `getItem`/`setItem`). Auth is prototype-only — any email/password signs in, session stored under `xpresso.auth.v1`. Profile data stored under `xpresso.profile.v1`.

- `lib/auth.ts` — session helpers (`signIn`, `signOut`, `isSignedIn`, `getSession`)
- `lib/profile.ts` — `Profile` type definition, `loadProfile`/`saveProfile`, `defaultProfile`

### Pages

- `/` (`app/page.tsx`) — sign-in form, redirects to `/profile`
- `/profile` (`app/profile.tsx`) — guarded by `isSignedIn()`; profile editor with live preview side-by-side
- `/nfc` (`app/nfc/page.tsx`) — public-facing NFC card preview (dark theme), reads from localStorage

### Components

- `components/ProfileForm.tsx` — controlled form bound to `Profile`
- `components/ProfilePreview.tsx` — light-theme card preview (used on `/profile`)
- `components/icons.tsx` — inline SVG icon components
- `components/ui/` — generic primitives (`Button`, `Input`, `Textarea`)

### Styling

Tailwind CSS v4 with PostCSS. No custom Tailwind config file — uses `@tailwindcss/postcss` plugin. Geist font loaded via `next/font/google`.

### Notable Config

- `next.config.ts` sets `typescript.ignoreBuildErrors: true` — TypeScript errors won't block builds.
- Profile photos use raw `<img>` tags (not `next/image`) to avoid needing remote image domain config.
