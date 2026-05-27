import { useMemo } from "react";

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
  trunkH: number;
  trunkW: number;
  canopyW: number;
  canopyH: number;
  canopyColor: string;
  trunkColor: string;
  type: "round" | "pine";
  rotation: number;
}

export default function Trees() {
  const trees = useMemo<TreeData[]>(() => {
    const rng = mulberry32(123);
    const canopyColors = ["#2d7a2d","#1e6b1e","#3a8a3a","#256025","#1a5c1a","#4a9a4a","#317531"];
    const trunkColors  = ["#6b4c2a","#7a5c30","#5c3d1e","#8b6914"];
    const result: TreeData[] = [];

    for (let i = 0; i < 80; i++) {
      let x: number, z: number, attempts = 0;
      do {
        x = (rng() - 0.5) * 94;
        z = (rng() - 0.5) * 94;
        attempts++;
      } while (Math.abs(x) < 6 && Math.abs(z) < 6 && attempts < 20);

      const type: "round" | "pine" = rng() > 0.5 ? "round" : "pine";
      result.push({
        x, z,
        trunkH:     1.6 + rng() * 2.2,
        trunkW:     0.22 + rng() * 0.12,
        canopyW:    1.4 + rng() * 1.6,
        canopyH:    1.2 + rng() * 1.4,
        canopyColor: canopyColors[Math.floor(rng() * canopyColors.length)],
        trunkColor:  trunkColors [Math.floor(rng() * trunkColors.length)],
        type,
        rotation: rng() * Math.PI * 2,
      });
    }
    return result;
  }, []);

  return (
    <group>
      {trees.map((tree, i) => (
        <group key={i} position={[tree.x, 0, tree.z]} rotation={[0, tree.rotation, 0]}>
          {/* Trunk — box */}
          <mesh position={[0, tree.trunkH / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[tree.trunkW, tree.trunkH, tree.trunkW]} />
            <meshStandardMaterial color={tree.trunkColor} roughness={0.95} />
          </mesh>

          {tree.type === "round" ? (
            <>
              {/* Round tree — stacked boxes */}
              <mesh position={[0, tree.trunkH + tree.canopyH * 0.38, 0]} castShadow>
                <boxGeometry args={[tree.canopyW, tree.canopyH * 0.72, tree.canopyW]} />
                <meshStandardMaterial color={tree.canopyColor} roughness={0.85} />
              </mesh>
              <mesh position={[0, tree.trunkH + tree.canopyH * 0.9, 0]} castShadow>
                <boxGeometry args={[tree.canopyW * 0.68, tree.canopyH * 0.54, tree.canopyW * 0.68]} />
                <meshStandardMaterial color={tree.canopyColor} roughness={0.85} />
              </mesh>
            </>
          ) : (
            <>
              {/* Pine tree — 3 stacked flaring boxes */}
              <mesh position={[0, tree.trunkH + tree.canopyH * 0.28, 0]} castShadow>
                <boxGeometry args={[tree.canopyW, tree.canopyH * 0.48, tree.canopyW]} />
                <meshStandardMaterial color={tree.canopyColor} roughness={0.85} />
              </mesh>
              <mesh position={[0, tree.trunkH + tree.canopyH * 0.74, 0]} castShadow>
                <boxGeometry args={[tree.canopyW * 0.74, tree.canopyH * 0.44, tree.canopyW * 0.74]} />
                <meshStandardMaterial color={tree.canopyColor} roughness={0.85} />
              </mesh>
              <mesh position={[0, tree.trunkH + tree.canopyH * 1.16, 0]} castShadow>
                <boxGeometry args={[tree.canopyW * 0.44, tree.canopyH * 0.38, tree.canopyW * 0.44]} />
                <meshStandardMaterial color={tree.canopyColor} roughness={0.85} />
              </mesh>
            </>
          )}
        </group>
      ))}
    </group>
  );
}
