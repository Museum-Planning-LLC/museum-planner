export type ExhibitTypology = "artifact" | "interactive" | "media" | "mixed";

export interface HierarchyNode {
  id: string;
  label: string;
  children?: HierarchyNode[];
}

/** One stop along the visitor path; includes rough footprint for 3D sketch. */
export interface Zone {
  id: string;
  name: string;
  /** Horizontal span along the chain direction (feet). */
  widthFt: number;
  /** Depth into the hall (feet). */
  depthFt: number;
  ceilingFt: number;
}

export interface Exhibit {
  id: string;
  title: string;
  typology: ExhibitTypology;
  dwellMinutes: number;
  zoneId: string;
}

export interface MuseumPlan {
  projectTitle: string;
  hierarchy: HierarchyNode;
  /** Ordered visitor sequence; each entry is a zone. */
  path: Zone[];
  exhibits: Exhibit[];
}
