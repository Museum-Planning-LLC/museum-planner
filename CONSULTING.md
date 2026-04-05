# Consulting workspace & MVI reference (local)

This **museum-planner** repo is the structured web app. **Methodology, sample reports, and early HTML prototypes** for the **Museum Vitality Index (MVI)** and related work live on your machine in a separate folder — not in git here (too large, mixed deliverables, possible client sensitivity).

## Canonical local path

**`~/Desktop/consulting`**

(On disk: `/Users/markwalhimer/Desktop/consulting`)

## What to use from there

| Kind | Typical locations | Notes |
|------|-------------------|--------|
| **MVI reports (HTML/PDF-style)** | `consulting/reports/` | e.g. Connecticut River Museum MVI report & executive summary. |
| **MVI / feasibility / “MVI in reverse” (MFI)** | `consulting/misc/` | e.g. `HNOC_MVI_Report.html`, `HNOC_MVI_Executive_Summary.html`, `Mystic_Seaport_Museum_MVI_Report.html`, `Scotia_Glenville_Museum_Feasibility_Index.html` (benchmarks, sq ft, visitation, budget tiers). |
| **MVI article / narrative** | `consulting/misc/mvi-article.html` | |
| **Museum School (static HTML demos)** | `consulting/museum-school/` | README lists GitHub Pages URLs; pages include **vitality** context fields. |
| **Museums Everywhere / registry** | `consulting/museum-planning/` | Briefs, `tree-registry.md`, POC HTML. |
| **US museum directory (large)** | `consulting/misc/museum-directory.html` (plus `museum-directory (1).html` … copies as you iterated) | **“30,000+ US Museums”** — search by name/city, stats bar, **CSV export** (`museum-directory-export.csv`). Aligns with peer / competitive context for MVI and local market work. **Live:** [museumplanning.github.io/museum-directory](https://museumplanning.github.io/museum-directory/) (also linked from `museum-school/README.md`). |
| **30-city prospect list (MFI)** | `consulting/misc/MFI_Prospect_List_Racial_Reconciliation_Museums.html` | Document scoped as **30 Cities** — racial reconciliation / local history museum prospects (MFI / MVI framing in the copy). Separate from the 30k national directory; useful for **comparable markets** thinking. |

## How this repo connects

- In the app, **Museum Vitality Index** stores **facility sq ft** and **Markdown notes** per project — aligned with cross-size benchmark thinking (e.g. 10k vs 50k sq ft).
- When you refine copy, dimensions, or benchmark language, **pull from** the consulting folder; keep **client-specific** or **confidential** material out of this public repo unless cleared.
- **Peer landscape** in the app’s **Local context & market** section pairs with the **directory** (who else is in the field) and, where relevant, **city-level prospect** work — same intellectual stack, different grain size (**national directory** vs **30-city list**).

## Git

- **`CONSULTING.md`** is safe to commit (paths + map only).
- Do **not** commit the full `Desktop/consulting` tree into this repository without a deliberate decision on size and confidentiality.
