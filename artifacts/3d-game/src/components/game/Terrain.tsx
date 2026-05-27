import { useMemo } from "react";
import * as THREE from "three";

const MAP_SIZE = 100;

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Terrain() {
  const grassColor      = "#4a8c3f";
  const darkGrassColor  = "#3a7230";

  // Flat plane geometry (no round subdivisions visible)
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(MAP_SIZE, MAP_SIZE, 1, 1);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Rectangular dark-grass patches
  const grassPatches = useMemo(() => {
    const rng = mulberry32(42);
    return Array.from({ length: 40 }, () => ({
      x: (rng() - 0.5) * 88,
      z: (rng() - 0.5) * 88,
      w: 2 + rng() * 7,
      d: 2 + rng() * 6,
      r: rng() * Math.PI,
    }));
  }, []);

  // Box flowers
  const flowers = useMemo(() => {
    const rng = mulberry32(99);
    const colors = ["#ff4466","#ffcc00","#ff8800","#cc44ff","#44aaff","#ffffff","#ff0088"];
    return Array.from({ length: 120 }, () => ({
      x: (rng() - 0.5) * 88,
      z: (rng() - 0.5) * 88,
      color: colors[Math.floor(rng() * colors.length)],
      s: 0.06 + rng() * 0.08,
    }));
  }, []);

  // Border fence posts (box-based)
  const fencePosts = useMemo(() => {
    const posts: { x: number; z: number }[] = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * 100 - 50;
      posts.push({ x: t, z: -50 });
      posts.push({ x: t, z:  50 });
      posts.push({ x: -50, z: t });
      posts.push({ x:  50, z: t });
    }
    return posts;
  }, []);

  // Fence horizontal rails
  const fenceRails = useMemo(() => [
    { axis: "z" as const, pos: -50, len: 100 },
    { axis: "z" as const, pos:  50, len: 100 },
    { axis: "x" as const, pos: -50, len: 100 },
    { axis: "x" as const, pos:  50, len: 100 },
  ], []);

  return (
    <group>
      {/* Ground plane */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={geometry}>
        <meshStandardMaterial color={grassColor} roughness={0.9} />
      </mesh>

      {/* Dark grass patches — flat box slabs */}
      {grassPatches.map((p, i) => (
        <mesh key={i} receiveShadow rotation={[-Math.PI / 2, p.r, 0]} position={[p.x, 0.005, p.z]}>
          <planeGeometry args={[p.w, p.d]} />
          <meshStandardMaterial color={darkGrassColor} roughness={0.9} />
        </mesh>
      ))}

      {/* Flowers — two crossed flat boxes + stem box */}
      {flowers.map((f, i) => (
        <group key={i} position={[f.x, 0, f.z]}>
          {/* Stem */}
          <mesh position={[0, 0.09, 0]} castShadow>
            <boxGeometry args={[0.015, 0.18, 0.015]} />
            <meshStandardMaterial color="#2d6e20" />
          </mesh>
          {/* Petal cross A */}
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[f.s * 2.2, f.s * 0.9, f.s * 0.9]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          {/* Petal cross B */}
          <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[f.s * 2.2, f.s * 0.9, f.s * 0.9]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          {/* Center */}
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[f.s, f.s, f.s]} />
            <meshStandardMaterial color="#ffee44" />
          </mesh>
        </group>
      ))}

      {/* Fence posts — boxes */}
      {fencePosts.map((p, i) => (
        <mesh key={i} position={[p.x, 0.5, p.z]} castShadow>
          <boxGeometry args={[0.16, 1.0, 0.16]} />
          <meshStandardMaterial color="#8b6914" roughness={0.95} />
        </mesh>
      ))}

      {/* Fence rails — long thin boxes on each side */}
      {fenceRails.map((r, i) => (
        <group key={i}>
          <mesh
            position={[
              r.axis === "z" ? 0 : r.pos,
              0.7,
              r.axis === "z" ? r.pos : 0,
            ]}
            rotation={[0, r.axis === "z" ? 0 : Math.PI / 2, 0]}
            castShadow
          >
            <boxGeometry args={[r.len, 0.06, 0.06]} />
            <meshStandardMaterial color="#a07820" roughness={0.9} />
          </mesh>
          <mesh
            position={[
              r.axis === "z" ? 0 : r.pos,
              0.35,
              r.axis === "z" ? r.pos : 0,
            ]}
            rotation={[0, r.axis === "z" ? 0 : Math.PI / 2, 0]}
            castShadow
          >
            <boxGeometry args={[r.len, 0.06, 0.06]} />
            <meshStandardMaterial color="#a07820" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
