"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";
import type { MuseumPlan } from "@/types/museum-plan";
import {
  exhibitOffsets,
  exhibitsForZone,
  placeZonesAlongPath,
} from "@/lib/zone-layout";

const ZONE_COLORS = [
  "#5c8899",
  "#8f8b6b",
  "#8b6b7f",
  "#6b8f7a",
  "#7a6b8f",
];

export function MuseumScene3D({ plan }: { plan: MuseumPlan }) {
  const placed = useMemo(() => placeZonesAlongPath(plan.path), [plan.path]);

  const totalLength = useMemo(() => {
    if (placed.length === 0) return 24;
    const last = placed[placed.length - 1];
    return last.minX + last.widthFt + 4;
  }, [placed]);

  const maxCeiling = useMemo(
    () => (plan.path.length ? Math.max(...plan.path.map((z) => z.ceilingFt)) : 11),
    [plan.path],
  );

  const focus = useMemo(
    () => [totalLength * 0.38, maxCeiling * 0.32, 0] as [number, number, number],
    [totalLength, maxCeiling],
  );

  return (
    <div className="h-[min(420px,45vh)] w-full overflow-hidden rounded-lg border border-zinc-300 bg-[#0f1418] dark:border-zinc-700">
      <Canvas
        camera={{
          position: [
            totalLength * 0.42,
            maxCeiling * 1.35,
            Math.max(26, totalLength * 0.48),
          ],
          fov: 42,
        }}
        shadows
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#0f1418"]} />
        <ambientLight intensity={0.5} />
        <directionalLight
          castShadow
          intensity={1.05}
          position={[totalLength * 0.6, maxCeiling * 2.2, totalLength * 0.5]}
        />

        <mesh
          receiveShadow
          rotation={[-Math.PI / 2, 0, 0]}
          position={[totalLength / 2, 0, 0]}
        >
          <planeGeometry args={[totalLength * 2.5, 72]} />
          <meshStandardMaterial color="#1e262d" />
        </mesh>

        {placed.map((z) => (
          <mesh
            key={z.id}
            castShadow
            position={[z.centerX, z.ceilingFt / 2, z.centerZ]}
          >
            <boxGeometry args={[z.widthFt, z.ceilingFt, z.depthFt]} />
            <meshStandardMaterial
              color={ZONE_COLORS[z.index % ZONE_COLORS.length]}
              metalness={0.1}
              opacity={0.94}
              roughness={0.62}
              transparent
            />
          </mesh>
        ))}

        {placed.flatMap((z) => {
          const list = exhibitsForZone(plan.exhibits, z.id);
          const offs = exhibitOffsets(list.length, z.depthFt);
          return list.map((ex, i) => (
            <mesh
              key={ex.id}
              castShadow
              position={[
                z.centerX + offs[i].ox,
                1.0,
                z.centerZ + offs[i].oz,
              ]}
            >
              <sphereGeometry args={[0.52, 20, 20]} />
              <meshStandardMaterial
                color="#e8c86a"
                emissive="#332508"
                emissiveIntensity={0.35}
                metalness={0.15}
                roughness={0.45}
              />
            </mesh>
          ));
        })}

        <OrbitControls
          enableDamping
          maxDistance={Math.max(90, totalLength * 2.2)}
          maxPolarAngle={Math.PI / 2 - 0.06}
          minDistance={10}
          target={focus}
        />
      </Canvas>
    </div>
  );
}
