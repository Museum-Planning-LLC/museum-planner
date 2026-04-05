# Museum planning

Next.js app: **museology model** (TypeScript), editor UI, and a **3D massing sketch** (React Three Fiber). Plan data is stored in the **browser** (`localStorage`) until you add a backend.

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
| `src/types/museum-plan.ts` | Plan / museology types |
| `src/lib/sample-plan.ts` | Sample data |
| `src/lib/zone-layout.ts` | Visitor path → layout for 3D |
| `src/components/museum-plan-app.tsx` | Main UI |
| `src/components/museum-scene-3d.tsx` | 3D view |

## Deploy

Typical target: **Vercel** (or any host that runs Node). Connect the **GitHub** repo; the host runs `npm install` and `npm run build` for you — no separate “static file server” unless you export static (this app is not configured for full static export).
