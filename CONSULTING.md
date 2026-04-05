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

## External data sources (planning & benchmarks)

Use these **outside** this app first (research / spreadsheets), then paste conclusions into **Local context**, **Vitality Index**, or future “indicative projections.” Nothing here is wired to APIs yet.

| Source | Role | Link |
|--------|------|------|
| **ProPublica Nonprofit Explorer** | IRS **Form 990**–based **revenue, expenses, assets** for nonprofit museums (and peers). Good for **order-of-magnitude operating cost / revenue** bands and financial health vs similar institutions — **not** a substitute for audited statements. | [projects.propublica.org/nonprofits](https://projects.propublica.org/nonprofits/) |
| **MuseumsUSA** | National **museum directory** (browse by location, category). Useful for **peer / competitive landscape** alongside IMLS and your own **30k directory** prototype. | [museumsusa.org](https://www.museumsusa.org/) |
| **U.S. Census / ACS** | **Local population & demographics** (catchment, income, age) — drives realistic **visitation** and **market** thinking. | [census.gov](https://www.census.gov/) (ACS) |
| **IMLS** | Federal museum data collections; **museum universe** / field statistics. | [imls.gov](https://www.imls.gov/) |

**Division of labor (conceptual):** **Census + local radius** → who lives near the project. **MuseumsUSA + IMLS + your directory** → who else operates in the field. **ProPublica / 990** → what comparable nonprofits roughly **spend and earn**. **Your MVI/MFI methodology** → how ratios tie **catchment, visitation, sq ft, and budget** into one story (as in consulting HTML reports).

## How this repo connects

- In the app, **Museum Vitality Index** stores **facility sq ft** and **Markdown notes** per project — aligned with cross-size benchmark thinking (e.g. 10k vs 50k sq ft).
- When you refine copy, dimensions, or benchmark language, **pull from** the consulting folder; keep **client-specific** or **confidential** material out of this public repo unless cleared.
- **Peer landscape** in the app’s **Local context & market** section pairs with the **directory** (who else is in the field) and, where relevant, **city-level prospect** work — same intellectual stack, different grain size (**national directory** vs **30-city list**).

## Git

- **`CONSULTING.md`** is safe to commit (paths + map only).
- Do **not** commit the full `Desktop/consulting` tree into this repository without a deliberate decision on size and confidentiality.
