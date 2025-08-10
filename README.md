# Rekaz Offline PWA (Next.js + next-pwa + Dexie)

**Assumptions**
- Using Next.js 14 App Router.
- No backend. Everything is client-side (IndexedDB via Dexie). Photos are compressed client-side and stored locally.
- Charts use Chart.js (light enough, cached by SW).
- PDF export uses jsPDF + autotable.
- iOS Add-to-Home-Screen (A2HS) is manual via Share → Add to Home Screen; Android shows in-app prompt automatically.

## Features
- Two company contexts with distinct themes + motion.
- Concave/inward buttons with press interactions (scale, tilt, gradient morph), respecting `prefers-reduced-motion`.
- Status chips with semantic colors or monochrome blues (feature flag toggle).
- CRUD for WO/WNSC with validation (client-side) and optional photo attachments (compressed).
- Dashboard filters + charts (completed over time, avg WNSC duration, breakdown by company).
- **Offline-first**: App Shell pre-cache + runtime caching via Workbox/next-pwa.
- **Storage**: IndexedDB (Dexie). Files table stores compressed photo Blobs. (Optional OPFS hook is trivial to add).
- **Export**: CSV (required) and Monthly PDF (client-side).
- **Security**: You can bolt-on a simple PIN at the UI level (no backend)—not enabled by default in this scaffold.
- **A11y**: RTL Arabic by default with EN toggle, contrast ≥ 4.5:1, reduced motion handling.

## Getting Started
```bash
# 1) Install
npm i

# 2) Dev
npm run dev

# 3) Build
npm run build && npm start
```

### Add to Home Screen (iOS)
1. Visit the deployed site in Safari.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Launch from the icon; it runs standalone (no Safari UI).

### Offline Behavior
- First visit online installs the Service Worker and precaches the app shell.
- Subsequent visits work with **no Wi‑Fi**.
- Navigation fallbacks to `/offline` when the network is unavailable.

### Vercel Deployment (GitHub → Vercel)
1. Push the repo to GitHub.
2. Import into Vercel (framework detected: Next.js).
3. Add build command: `npm run build`. Output directory defaults to `.next`.
4. Every push to `main` auto-deploys.

### CI
GitHub Actions workflow runs lint, typecheck, unit tests, build, and Playwright (headless). Lighthouse step is provided as a comment.

### Scripts
- `npm run gen:icons` – Generates icons from `public/icon-base.png` using Sharp and updates `manifest.json`.

### Project Structure
```
/web-pwa
  app/                # App Router pages (dashboard, offline)
  components/         # UI components (concave button, status chip, forms, charts, toolbar)
  lib/                # Dexie DB, models, seed, export, image compression
  public/             # manifest, icons, offline.html, samples
  scripts/            # icon generator
```

## Tests
- **Unit (Vitest)**: duration calculation and validators.
- **E2E (Playwright)**: CRUD, CSV/PDF export, offline navigation.

## Accessibility
- RTL Arabic by default (toggle EN). Labels on inputs/buttons. Respect `prefers-reduced-motion`.

## Performance
- 60fps interactions with reduced shadows/animations on presses. Avoids heavy blurs; gradients are CSS-based.

## Residual Gaps
- PIN lock is suggested but not implemented—add a gate screen that stores a hashed PIN in localStorage.
- OPFS storage demo is not enabled; current build stores files in IndexedDB Blobs (sufficient offline).
- Replace placeholder icons in `/public/icons` using `npm run gen:icons` with your brand assets.
```
