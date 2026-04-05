# Museum Planning Tool — Vision, Stack & Next Revisions

**Everything for this prototype lives in one place:** `~/Projects/museum-planning` — the Next.js app and **`museum-planning-tool-vision.md`** (this file).

**MVI / consulting reference (local only):** see **`CONSULTING.md`** — maps this repo to **`~/Desktop/consulting`** (sample MVI reports, feasibility HTML, museum-school demos). Not duplicated in git as bulk files.

Working document for **Mark Walhimer** — product intent, **museology-first** architecture, what is built in this repo today, and a **revision checklist** you can work through.

---

## 1. Purpose

Build toward **not** a generic AI room generator, but a **museum-specific conceptual planning tool**: **interpretive hierarchy**, **visitor sequence**, **dwell / pacing**, **exhibit typologies**, and honest **conceptual** (not CD) outputs.

The **source of truth** is **planning data** — the **museology** — not meshes.

---

## 2. Why museology must lead (lesson from Three.js–only experiments)

If the product is **Three.js–first**, the **scene graph** tends to take over: everything becomes **objects in space** (meshes, transforms, materials). The **museum** as **story, sequence, meaning, and operations** does not emerge from the renderer unless you model it **outside** WebGL.

**Rule for this product:** **Museology lives in typed structure + UI.** **3D** is a **derived sketch** (massing, “where does this sit in the hall”) — optional depth, not the definition of the museum.

---

## 3. Context: why this tool, why now

- Much of the work is **conceptual planning**; **roughly one in ten** projects may reach construction. Effort goes into **communicating** schemes that may never be built.
- **Blender / BIM** are right for **documentation and hired viz**, not necessarily the daily loop for **narrative iteration** unless you choose that craft.
- **AI** is useful as **assist** on top of **structured** plans (labels, options), not as a replacement for **your** methodology encoded in data.
- The **moat** is **museum planning + museology** in the **data model and UX**, not generic 3D novelty.

---

## 4. What this product is **not**

| Not this | Why |
|----------|-----|
| **Mesh / Shap-E as core** | Optional assets only; not narrative or interpretive truth. |
| **Blender/BIM as the daily “planner”** for everyone | Fine for deliverables; not required to capture **hierarchy + path + dwell** quickly. |
| **Three.js / Babylon as the “architecture app”** | **Delivery / illustration** engines when fed data or assets — not exhibit-design or BIM. |
| **“AI room generator”** | Does not replace **interpretive hierarchy**, **path design**, **dwell**, **typologies** as **editable planning data**. |

---

## 5. What this product **is**

- **Interpretive hierarchy** — big idea → themes → threads (extensible).
- **Visitor path** — ordered sequence through **zones** (not only a static floor outline).
- **Zone footprint (conceptual)** — width / depth / ceiling in **feet** for **massing**, not construction documents.
- **Exhibits** — title, **typology**, **dwell**, **link to zone**.
- **Local context & market** — place, optional service radius, Markdown for demographics, peer museums (e.g. IMLS / field data), visitor-centered implications.
- **Venue-type checkboxes** — guidelines only (children’s, science center, university units, etc.).
- **Museum Vitality Index** — optional **facility sq ft** plus Markdown for **benchmarks** so institutions of different sizes (e.g. 10,000 vs 50,000 sq ft) can be compared on shared dimensions and **what needs work**; full scoring methodology may live in a **companion repository** and link in later.
- **Explicit labeling** — conceptual planning and communication; CDs only if a downstream process says so.

Later (optional): LLM assist, richer diagrams (e.g. React Flow), imported glTF shells, collaboration, versioning, **API hooks** for IMLS / Census / Vitality calculations.

---

## 6. Current stack — **this repository** (as implemented)

| Layer | Technology | Notes |
|--------|------------|--------|
| **Framework** | **Next.js 16** (App Router) | Full-stack capable; API/auth not wired yet. |
| **UI** | **React 19** + **TypeScript** | |
| **Styling** | **Tailwind CSS v4** | |
| **3D** | **Three.js** via **@react-three/fiber** + **@react-three/drei** (`OrbitControls`, etc.) | **View only** — boxes + exhibit markers from plan data. |
| **Persistence** | **`localStorage` (browser)** | No server DB; no login. |
| **Database / ORM** | *None yet* | Next step when you want real projects and backup. |

**Principal code locations:**

| Area | Path |
|------|------|
| Types (museology + spatial sketch) | `src/types/museum-plan.ts` |
| Sample plan | `src/lib/sample-plan.ts` |
| Zone layout along path → 3D | `src/lib/zone-layout.ts` |
| Main editor UI | `src/components/museum-plan-app.tsx` |
| Exhibition objectives, local market, vitality index | `exhibition-objectives.tsx`, `local-market-context.tsx`, `museum-vitality-index.tsx` |
| Venue tags | `venue-tags.ts`, `venue-tag-picker.tsx` |
| 3D sketch | `src/components/museum-scene-3d.tsx` |
| App entry | `src/app/page.tsx` |

**Run locally:** `npm install` once, then `npm run dev` → [http://localhost:3000](http://localhost:3000). See **`README.md`** in this repo for the full path.

---

## 7. Target stack — **recommended next** (not all built yet)

When you move from **personal sketch** to **product**:

| Layer | Recommendation |
|--------|----------------|
| **Language** | **TypeScript** (keep) |
| **App** | **Next.js** (keep) |
| **Database** | **PostgreSQL** + **Prisma** |
| **Auth** | **Auth.js**, **Clerk**, or **Supabase Auth** (choose one) |
| **Hosting** | **Vercel** or any Node host |
| **Diagrams** (optional) | **React Flow** / XYFlow for non-linear flows |
| **3D** | Keep **R3F** as **optional view**; do not move museology into the scene graph |

**Optional:** small **Python (FastAPI)** service only if you need heavy ML batch jobs; LLM calls can stay in Next.js route handlers for a long time.

---

## 8. Next revisions — **checklist to work through**

Use this as a sequence you can edit and tick off.

### A. Product / museology (define before more code)

- [ ] **Lock v1 fields:** what must every **project** have (e.g. audience, goals, key messages)?
- [ ] **Hierarchy rules:** max depth, naming, can themes attach to **multiple** zones?
- [ ] **Path model:** strictly linear only, or **branches** / optional digressions later?
- [ ] **Exhibit ↔ interpretive nodes:** one-to-one, many-to-many, or “primary story” per exhibit?
- [ ] **Dwell:** per-exhibit only, or also **zone totals** / **whole-visit** budget?
- [ ] **Outputs:** what do you export for clients (PDF outline, JSON, one-page summary)?

### B. Data & persistence

- [ ] Add **PostgreSQL** + **Prisma** schema aligned with the museology decisions above.
- [ ] Replace **localStorage** with **API routes** + DB for at least **projects CRUD**.
- [ ] **User accounts** and “my projects” list.

### C. UX

- [ ] **Project list** (new / duplicate / archive).
- [ ] Optional **schemes** or **snapshots** (Option A / B) for conceptual work.
- [ ] **Diagram** view if path is not strictly linear (React Flow).

### D. 3D view (stay thin)

- [ ] **Labels** or legend tied to **zone names** (still data-driven).
- [ ] **Screenshot** or **export image** for decks.
- [ ] Optional **glTF** import for **one** hero space — plan data still authoritative for story.

### E. AI (when ready)

- [ ] Copilots that **write into your schema** (draft labels, suggest subthemes) with **human approve** — never let the model become the only source of truth.

### F. Collaboration (when needed)

- [ ] Shared links, comments, or real-time co-edit — pick based on how you work with clients.

---

## 9. Landscape reference (orientation only)

**Planning / market data (see also `CONSULTING.md`):**

- **ProPublica Nonprofit Explorer** — [projects.propublica.org/nonprofits](https://projects.propublica.org/nonprofits/) — **Form 990**–based revenue and expenses for nonprofit peers (rough **operating cost / revenue** bands).
- **MuseumsUSA** — [museumsusa.org](https://www.museumsusa.org/) — **museum directory** by location and category (peer landscape).
- **U.S. Census / ACS** — local **demographics** and catchment thinking.
- **IMLS** — [imls.gov](https://www.imls.gov/) — federal museum data / universe statistics.

**3D / delivery (technical):**

- **Shap-E** — [github.com/openai/shap-e](https://github.com/openai/shap-e) — supplemental meshes, not core planning.
- **Three.js** — [threejs.org](https://threejs.org/)
- **Babylon.js** — [babylonjs.com](https://www.babylonjs.com/) — alternative web engine; same rule: **view**, not museology store.
- **Speckle** — [speckle.systems](https://speckle.systems/) — AEC data / viewer patterns if BIM becomes a source of truth for specific jobs.
- **xeokit** — [xeokit.io](https://xeokit.io/) — browser BIM viewing.

---

## 10. One-line summary

**Museology and planning data first (TypeScript model + UI); Next.js + optional R3D sketch today; PostgreSQL + auth + projects next; 3D and AI stay layers, not the center.**

---

*Revise this file as your v1 museology spec tightens — it is the document you can walk through while the product evolves.*
