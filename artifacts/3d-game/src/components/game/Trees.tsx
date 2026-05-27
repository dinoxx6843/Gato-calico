import { useMemo } from "react";
import * as THREE from "three";

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface TreeData {
  x: number;
  z: number;
  trunkHeight: number;
  trunkRadius: number;
  canopyRadius: number;
  canopyY: number;
  canopyColor: string;
  trunkColor: string;
  layers: number;
  rotation: number;
}

export default function Trees() {
  const trees = useMemo<TreeData[]>(() => {
    const rng = mulberry32(123);
    const result: TreeData[] = [];
    const canopyColors = [
      "#2d7a2d",
      "#1e6b1e",
      "#3a8a3a",
      "#256025",
      "#1a5c1a",
      "#4a9a4a",
      "#317531",
    ];
    const trunkColors = ["#6b4c2a", "#7a5c30", "#5c3d1e", "#8b6914"];

    const count = 80;
    for (let i = 0; i < count; i++) {
      let x: number, z: number;
      let attempts = 0;
      do {
        x = (rng() - 0.5) * 96;
        z = (rng() - 0.5) * 96;
        attempts++;
      } while (
        (Math.abs(x) < 5 && Math.abs(z) < 5) && attempts < 20
      );

      const trunkHeight = 1.8 + rng() * 2.5;
      const trunkRadius = 0.12 + rng() * 0.1;
      const canopyRadius = 1.2 + rng() * 1.4;
      const layers = 2 + Math.floor(rng() * 2);

      result.push({
        x,
        z,
        trunkHeight,
        trunkRadius,
        canopyRadius,
        canopyY: trunkHeight + canopyRadius * 0.5,
        canopyColor: canopyColors[Math.floor(rng() * canopyColors.length)],
        trunkColor: trunkColors[Math.floor(rng() * trunkColors.length)],
        layers,
        rotation: rng() * Math.PI * 2,
      });
    }
    return result;
  }, []);

  return (
    <group>
      {trees.map((tree, i) => (
        <Tree key={i} tree={tree} />
      ))}
    </group>
  );
}

function Tree({ tree }: { tree: TreeData }) {
  const { x, z, trunkHeight, trunkRadius, canopyRadius, canopyY, canopyColor, trunkColor, layers, rotation } = tree;

  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]}>
      {/* Trunk */}
      <mesh
        position={[0, trunkHeight / 2, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[trunkRadius * 0.7, trunkRadius, trunkHeight, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.95} />
      </mesh>

      {/* Canopy layers (stacked cones for pine-like or sphere for round) */}
      {layers === 2 ? (
        <>
          {/* Round tree */}
          <mesh position={[0, canopyY, 0]} castShadow>
            <sphereGeometry args={[canopyRadius, 10, 10]} />
            <meshStandardMaterial color={canopyColor} roughness={0.85} />
          </mesh>
          {/* Second slightly smaller sphere on top */}
          <mesh position={[0, canopyY + canopyRadius * 0.65, 0]} castShadow>
            <sphereGeometry args={[canopyRadius * 0.65, 10, 10]} />
            <meshStandardMaterial color={canopyColor} roughness={0.85} />
          </mesh>
        </>
      ) : (
        <>
          {/* Pine tree - 3 cone layers */}
          <mesh position={[0, trunkHeight + canopyRadius * 0.4, 0]} castShadow>
            <coneGeometry args={[canopyRadius, canopyRadius * 1.2, 8]} />
            <meshStandardMaterial color={canopyColor} roughness={0.85} />
          </mesh>
          <mesh position={[0, trunkHeight + canopyRadius * 0.85, 0]} castShadow>
            <coneGeometry args={[canopyRadius * 0.75, canopyRadius, 8]} />
            <meshStandardMaterial color={canopyColor} roughness={0.85} />
          </mesh>
          <mesh position={[0, trunkHeight + canopyRadius * 1.3, 0]} castShadow>
            <coneGeometry args={[canopyRadius * 0.45, canopyRadius * 0.8, 8]} />
            <meshStandardMaterial color={canopyColor} roughness={0.85} />
          </mesh>
        </>
      )}
    </group>
  );
}
