# Museum planning

## What this is

A small **website app** you run with **Node** on your computer. The browser still shows **HTML** and **CSS**, but the main UI is not hand-written `.html` files — **[Next.js](https://nextjs.org)** builds pages from **[React](https://react.dev)** components.

| Piece | Role |
|--------|------|
| **HTML / CSS** | What the browser displays. **[Tailwind CSS](https://tailwindcss.com)** styles the UI via class names. |
| **TypeScript** | The language used for app logic (museum plan data, forms, saving to the browser). |
| **React** | UI library: screens are components that update when data changes. |
| **Next.js** | Framework around React: dev server (`npm run dev`), routing, production build. |
| **Three.js** (via [React Three Fiber](https://r3f.docs.pmnd.rs/)) | **WebGL 3D** in the browser — the simple massing sketch (boxes + markers). |

**Product:** a **conceptual museum planning** tool — venue-type lenses, **local market** context, **exhibition objectives**, optional **Museum Vitality Index** notes (benchmarks across facility sizes, e.g. 10k vs 50k sq ft), then interpretive hierarchy, visitor path, exhibits, and a rough **3D sketch**. Plan state lives in the **browser** (`localStorage`) until you add a backend. A separate repo can hold the full Vitality Index methodology; this app stores project-level notes and sq ft.

**One line:** *Next.js + React + TypeScript + Tailwind, with Three.js for the 3D preview pane.*

## How to run it

This is a **normal Node / Next.js project**. You run a **local dev server** on your machine — you do **not** open `index.html` in the browser.

**Once:**

```bash
cd ~/Projects/museum-planning
npm install
```

**Every time you work on it:**

```bash
cd ~/Projects/museum-planning
npm run dev
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

- **Stop the server:** press `Ctrl+C` in the terminal.

**Production build (optional, local test):**

```bash
npm run build
npm start
```

Then open **http://localhost:3000** (Next uses port 3000 by default for `next start` as well).

## Other commands

```bash
npm run lint
```

## Source layout (short)

| Path | Role |
|------|------|
| `museum-planning-tool-vision.md` | Product intent, stack, next steps |
| `CONSULTING.md` | Map to **`~/Desktop/consulting`** + **external data** for planning: [ProPublica Nonprofit Explorer](https://projects.propublica.org/nonprofits/) (990 / financial peers), [MuseumsUSA](https://www.museumsusa.org/) (directory), Census/ACS, IMLS — see file; MVI/MFI HTML, **30k** [directory](https://museumplanning.github.io/museum-directory/), **30-city** MFI list |
| `src/types/museum-plan.ts` | Plan / museology types |
| `src/lib/sample-plan.ts` | Sample data |
| `src/lib/zone-layout.ts` | Visitor path → layout for 3D |
| `src/components/museum-plan-app.tsx` | Main UI |
| `src/components/museum-vitality-index.tsx` | Vitality Index (sq ft + benchmark notes) |
| `src/components/museum-scene-3d.tsx` | 3D view |

## Deploy

Typical target: **Vercel** (or any host that runs Node). Connect the **GitHub** repo; the host runs `npm install` and `npm run build` for you — no separate “static file server” unless you export static (this app is not configured for full static export).
