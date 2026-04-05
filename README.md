# Museum planning

One folder for the **prototype app**, the **original single-file demo**, and the **vision / stack / next-steps** doc.

## What’s here

| Item | Purpose |
|------|--------|
| **`npm run dev`** → [http://localhost:3000](http://localhost:3000) | **Next.js app** — museology model (TypeScript), editor UI, **3D massing sketch** (React Three Fiber). |
| **`public/museum-planning-poc.html`** | **Legacy single-file** demo (same ideas, no Node). With the dev server running, open [http://localhost:3000/museum-planning-poc.html](http://localhost:3000/museum-planning-poc.html). You can also open the file directly from disk in a browser. |
| **`museum-planning-tool-vision.md`** | Product intent, **current stack**, revision checklist — work through this as the spec evolves. |

## Commands

```bash
npm install
npm run dev
```

```bash
npm run build
npm run lint
```

## Source layout (short)

- `src/types/museum-plan.ts` — plan / museology types  
- `src/lib/sample-plan.ts` — sample data  
- `src/lib/zone-layout.ts` — path order → layout for 3D  
- `src/components/museum-plan-app.tsx` — main UI  
- `src/components/museum-scene-3d.tsx` — 3D view
