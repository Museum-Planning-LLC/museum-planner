import type { MuseumPlan } from "@/types/museum-plan";

export const SAMPLE_PLAN: MuseumPlan = {
  projectTitle: "Regional history — local museum (concept)",
  hierarchy: {
    id: "root",
    label: "Shared authority & many stories",
    children: [
      {
        id: "t1",
        label: "Land & first peoples",
        children: [
          { id: "th1", label: "Geology & watershed" },
          { id: "th2", label: "Indigenous continuity" },
        ],
      },
      {
        id: "t2",
        label: "Industry & migration",
        children: [{ id: "th3", label: "Labor & community" }],
      },
    ],
  },
  path: [
    {
      id: "z1",
      name: "Orientation",
      widthFt: 18,
      depthFt: 20,
      ceilingFt: 11,
    },
    {
      id: "z2",
      name: "Land & first peoples",
      widthFt: 20,
      depthFt: 20,
      ceilingFt: 11,
    },
    {
      id: "z3",
      name: "Industry & migration",
      widthFt: 20,
      depthFt: 20,
      ceilingFt: 11,
    },
    {
      id: "z4",
      name: "Reflection / forum",
      widthFt: 16,
      depthFt: 18,
      ceilingFt: 11,
    },
  ],
  exhibits: [
    {
      id: "e1",
      title: "Timeline wall + vitrines",
      typology: "mixed",
      dwellMinutes: 8,
      zoneId: "z2",
    },
    {
      id: "e2",
      title: "Interactive map table",
      typology: "interactive",
      dwellMinutes: 6,
      zoneId: "z2",
    },
    {
      id: "e3",
      title: "Oral history station",
      typology: "media",
      dwellMinutes: 5,
      zoneId: "z3",
    },
  ],
};
