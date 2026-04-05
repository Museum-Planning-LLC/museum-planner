import type { Exhibit, Zone } from "@/types/museum-plan";

const GAP_FT = 2;

export type PlacedZone = Zone & {
  index: number;
  /** World X of zone center (feet; 1 unit = 1 ft in Three). */
  centerX: number;
  /** World Z of zone center. */
  centerZ: number;
  /** Left edge X for stacking exhibits. */
  minX: number;
};

export function placeZonesAlongPath(zones: Zone[]): PlacedZone[] {
  let cursorX = 0;
  return zones.map((z, index) => {
    const minX = cursorX;
    const centerX = cursorX + z.widthFt / 2;
    cursorX += z.widthFt + GAP_FT;
    return {
      ...z,
      index,
      centerX,
      centerZ: 0,
      minX,
    };
  });
}

export function exhibitsForZone(exhibits: Exhibit[], zoneId: string): Exhibit[] {
  return exhibits.filter((e) => e.zoneId === zoneId);
}

/** Small offsets so multiple exhibits in one zone do not sit on the same point. */
export function exhibitOffsets(count: number, depthFt: number): { ox: number; oz: number }[] {
  if (count <= 0) return [];
  const out: { ox: number; oz: number }[] = [];
  const spread = Math.min(6, depthFt * 0.35);
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
    out.push({ ox: t * 2, oz: (i % 2 === 0 ? 1 : -1) * spread * 0.25 });
  }
  return out;
}
