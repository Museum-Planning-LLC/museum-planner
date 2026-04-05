"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  Exhibit,
  ExhibitTypology,
  HierarchyNode,
  MuseumPlan,
  Zone,
} from "@/types/museum-plan";
import { SAMPLE_PLAN } from "@/lib/sample-plan";
import { MuseumScene3D } from "@/components/museum-scene-3d";

const STORAGE_KEY = "museum-planning-v1";
const TYPOLOGIES: ExhibitTypology[] = [
  "artifact",
  "interactive",
  "media",
  "mixed",
];

function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function updateHierarchyLabel(
  node: HierarchyNode,
  id: string,
  label: string,
): HierarchyNode {
  if (node.id === id) return { ...node, label };
  if (!node.children?.length) return node;
  return {
    ...node,
    children: node.children.map((c) => updateHierarchyLabel(c, id, label)),
  };
}

function addHierarchyChild(node: HierarchyNode, parentId: string): HierarchyNode {
  const child: HierarchyNode = {
    id: newId("node"),
    label: "New thread",
  };
  if (node.id === parentId) {
    return { ...node, children: [...(node.children ?? []), child] };
  }
  if (!node.children?.length) return node;
  return {
    ...node,
    children: node.children.map((c) => addHierarchyChild(c, parentId)),
  };
}

function HierarchyList({
  node,
  onLabelChange,
  onAddChild,
}: {
  node: HierarchyNode;
  onLabelChange: (id: string, label: string) => void;
  onAddChild: (parentId: string) => void;
}) {
  return (
    <li className="mt-1">
      <div className="flex flex-wrap items-center gap-1">
        <input
          className="min-w-[12rem] flex-1 rounded border border-zinc-300 bg-white px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-900"
          value={node.label}
          onChange={(e) => onLabelChange(node.id, e.target.value)}
        />
        <button
          type="button"
          className="rounded border border-zinc-300 px-2 py-0.5 text-xs text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          onClick={() => onAddChild(node.id)}
        >
          + child
        </button>
      </div>
      {node.children?.length ? (
        <ul className="ml-3 mt-1 border-l border-zinc-200 pl-3 dark:border-zinc-700">
          {node.children.map((c) => (
            <HierarchyList
              key={c.id}
              node={c}
              onAddChild={onAddChild}
              onLabelChange={onLabelChange}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function MuseumPlanApp() {
  const [plan, setPlan] = useState<MuseumPlan>(SAMPLE_PLAN);
  const [jsonOpen, setJsonOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as MuseumPlan;
      queueMicrotask(() => setPlan(parsed));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      /* ignore */
    }
  }, [plan]);

  const setTitle = useCallback((projectTitle: string) => {
    setPlan((p) => ({ ...p, projectTitle }));
  }, []);

  const onHierarchyLabel = useCallback((id: string, label: string) => {
    setPlan((p) => ({
      ...p,
      hierarchy: updateHierarchyLabel(p.hierarchy, id, label),
    }));
  }, []);

  const onAddHierarchyChild = useCallback((parentId: string) => {
    setPlan((p) => ({
      ...p,
      hierarchy: addHierarchyChild(p.hierarchy, parentId),
    }));
  }, []);

  const updateZone = useCallback((id: string, patch: Partial<Zone>) => {
    setPlan((p) => ({
      ...p,
      path: p.path.map((z) => (z.id === id ? { ...z, ...patch } : z)),
    }));
  }, []);

  const moveZone = useCallback((index: number, dir: -1 | 1) => {
    setPlan((p) => {
      const j = index + dir;
      if (j < 0 || j >= p.path.length) return p;
      const next = [...p.path];
      [next[index], next[j]] = [next[j], next[index]];
      return { ...p, path: next };
    });
  }, []);

  const addZone = useCallback(() => {
    setPlan((p) => ({
      ...p,
      path: [
        ...p.path,
        {
          id: newId("z"),
          name: "New zone",
          widthFt: 18,
          depthFt: 20,
          ceilingFt: 11,
        },
      ],
    }));
  }, []);

  const updateExhibit = useCallback((id: string, patch: Partial<Exhibit>) => {
    setPlan((p) => ({
      ...p,
      exhibits: p.exhibits.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  }, []);

  const addExhibit = useCallback(() => {
    const zoneId = plan.path[0]?.id ?? newId("z");
    setPlan((p) => ({
      ...p,
      exhibits: [
        ...p.exhibits,
        {
          id: newId("e"),
          title: "New exhibit",
          typology: "mixed",
          dwellMinutes: 5,
          zoneId: p.path[0]?.id ?? zoneId,
        },
      ],
    }));
  }, [plan.path]);

  const resetSample = useCallback(() => {
    setPlan(SAMPLE_PLAN);
    setJsonOpen(false);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Museum planning
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          Concept prototype: interpretive hierarchy, visitor path with footprint
          (feet), exhibits with dwell — wired to a rough 3D sketch. Not
          construction documentation.
        </p>
      </header>

      <p className="mb-4 rounded-md border border-amber-200/80 bg-amber-50 px-3 py-2 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100">
        State saves to this browser (localStorage). Reset loads the sample plan
        again.
      </p>

      <section className="mb-6">
        <label className="text-xs font-medium uppercase tracking-wide text-zinc-500">
          Project title
        </label>
        <input
          className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 font-serif text-lg dark:border-zinc-600 dark:bg-zinc-900"
          value={plan.projectTitle}
          onChange={(e) => setTitle(e.target.value)}
        />
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">
          3D sketch (path → volumes)
        </h2>
        <p className="mb-2 text-xs text-zinc-500">
          Zones are placed in path order along X; edit widths below to see the
          chain lengthen or shorten. Gold spheres = exhibit markers in zone.
        </p>
        <MuseumScene3D plan={plan} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
          <h2 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">
            Interpretive hierarchy
          </h2>
          <p className="mb-2 text-xs text-zinc-500">Big idea → themes → threads.</p>
          <ul className="list-none pl-0">
            <HierarchyList
              node={plan.hierarchy}
              onAddChild={onAddHierarchyChild}
              onLabelChange={onHierarchyLabel}
            />
          </ul>
        </section>

        <section className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
          <h2 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">
            Visitor path & footprint
          </h2>
          <p className="mb-3 text-xs text-zinc-500">
            Order = sequence. Dimensions in feet (conceptual massing).
          </p>
          <div className="flex flex-col gap-3">
            {plan.path.map((z, i) => (
              <div
                key={z.id}
                className="rounded-md border border-zinc-200 p-3 dark:border-zinc-700"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-800 text-xs font-semibold text-white dark:bg-teal-700">
                    {i + 1}
                  </span>
                  <input
                    className="min-w-[8rem] flex-1 rounded border border-zinc-300 px-2 py-1 text-sm dark:border-zinc-600 dark:bg-zinc-900"
                    value={z.name}
                    onChange={(e) => updateZone(z.id, { name: e.target.value })}
                  />
                  <button
                    type="button"
                    className="rounded border border-zinc-300 px-2 py-1 text-xs dark:border-zinc-600"
                    onClick={() => moveZone(i, -1)}
                    disabled={i === 0}
                  >
                    Up
                  </button>
                  <button
                    type="button"
                    className="rounded border border-zinc-300 px-2 py-1 text-xs dark:border-zinc-600"
                    onClick={() => moveZone(i, 1)}
                    disabled={i === plan.path.length - 1}
                  >
                    Down
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <label className="text-zinc-500">Width</label>
                    <input
                      type="number"
                      min={4}
                      step={1}
                      className="mt-0.5 w-full rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={z.widthFt}
                      onChange={(e) =>
                        updateZone(z.id, {
                          widthFt: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-zinc-500">Depth</label>
                    <input
                      type="number"
                      min={4}
                      step={1}
                      className="mt-0.5 w-full rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={z.depthFt}
                      onChange={(e) =>
                        updateZone(z.id, {
                          depthFt: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-zinc-500">Ceiling</label>
                    <input
                      type="number"
                      min={8}
                      step={0.5}
                      className="mt-0.5 w-full rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={z.ceilingFt}
                      onChange={(e) =>
                        updateZone(z.id, {
                          ceilingFt: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="self-start rounded border border-dashed border-zinc-400 px-3 py-1.5 text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900"
              onClick={addZone}
            >
              + Add zone
            </button>
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
        <h2 className="font-serif text-lg font-medium text-zinc-900 dark:text-zinc-100">
          Exhibits
        </h2>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-left text-xs uppercase text-zinc-500 dark:border-zinc-700">
                <th className="pb-2 pr-2">Title</th>
                <th className="pb-2 pr-2">Typology</th>
                <th className="pb-2 pr-2">Dwell (min)</th>
                <th className="pb-2">Zone</th>
              </tr>
            </thead>
            <tbody>
              {plan.exhibits.map((ex) => (
                <tr
                  key={ex.id}
                  className="border-b border-zinc-100 dark:border-zinc-800"
                >
                  <td className="py-2 pr-2">
                    <input
                      className="w-full rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={ex.title}
                      onChange={(e) =>
                        updateExhibit(ex.id, { title: e.target.value })
                      }
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <select
                      className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={ex.typology}
                      onChange={(e) =>
                        updateExhibit(ex.id, {
                          typology: e.target.value as ExhibitTypology,
                        })
                      }
                    >
                      {TYPOLOGIES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      min={0}
                      step={1}
                      className="w-20 rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={ex.dwellMinutes}
                      onChange={(e) =>
                        updateExhibit(ex.id, {
                          dwellMinutes: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </td>
                  <td className="py-2">
                    <select
                      className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-600 dark:bg-zinc-900"
                      value={ex.zoneId}
                      onChange={(e) =>
                        updateExhibit(ex.id, { zoneId: e.target.value })
                      }
                    >
                      {plan.path.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded bg-zinc-900 px-3 py-2 text-sm text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            onClick={addExhibit}
          >
            Add exhibit
          </button>
          <button
            type="button"
            className="rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
            onClick={() => setJsonOpen((o) => !o)}
          >
            {jsonOpen ? "Hide" : "Show"} JSON model
          </button>
          <button
            type="button"
            className="rounded border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-600"
            onClick={resetSample}
          >
            Reset to sample
          </button>
        </div>
        {jsonOpen ? (
          <pre className="mt-4 max-h-64 overflow-auto rounded-md bg-zinc-900 p-3 font-mono text-xs text-zinc-200">
            {JSON.stringify(plan, null, 2)}
          </pre>
        ) : null}
      </section>
    </div>
  );
}
