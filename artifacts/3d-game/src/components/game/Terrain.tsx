import { useRef, useEffect, useMemo } from "react";
import * as THREE from "three";

const MAP_SIZE  = 100;
const WALL_H    = 8;   // 10 player-blocks (player ≈ 0.8 units tall)
const WALL_HALF = 50;

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─── 3-D grass blades using InstancedMesh ─── */
const GRASS_COUNT = 900;

function GrassField() {
  const bladeARef = useRef<THREE.InstancedMesh>(null);
  const bladeBRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const rng    = mulberry32(77);
    const dummy  = new THREE.Object3D();
    const a      = bladeARef.current;
    const b      = bladeBRef.current;
    if (!a || !b) return;

    for (let i = 0; i < GRASS_COUNT; i++) {
      const x    = (rng() - 0.5) * 96;
      const z    = (rng() - 0.5) * 96;
      const s    = 0.7 + rng() * 0.8;
      const rotY = rng() * Math.PI;

      dummy.position.set(x, 0.13 * s, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      a.setMatrixAt(i, dummy.matrix);

      dummy.rotation.y = rotY + Math.PI / 2;
      dummy.updateMatrix();
      b.setMatrixAt(i, dummy.matrix);
    }
    a.instanceMatrix.needsUpdate = true;
    b.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh ref={bladeARef} args={[undefined, undefined, GRASS_COUNT]} castShadow>
        <boxGeometry args={[0.07, 0.26, 0.014]} />
        <meshStandardMaterial color="#3aaa28" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={bladeBRef} args={[undefined, undefined, GRASS_COUNT]} castShadow>
        <boxGeometry args={[0.07, 0.26, 0.014]} />
        <meshStandardMaterial color="#2d9020" roughness={0.9} />
      </instancedMesh>
    </>
  );
}

/* ─── Flower patches ─── */
const FLOWERS = (() => {
  const rng = mulberry32(99);
  const colors = ["#ff4466","#ffcc00","#ff8800","#cc44ff","#44aaff","#ffffff","#ff0088"];
  return Array.from({ length: 100 }, () => ({
    x: (rng() - 0.5) * 88, z: (rng() - 0.5) * 88,
    color: colors[Math.floor(rng() * colors.length)],
    s: 0.06 + rng() * 0.08,
  }));
})();

/* ─── Dark-grass patches ─── */
const PATCHES = (() => {
  const rng = mulberry32(42);
  return Array.from({ length: 30 }, () => ({
    x: (rng() - 0.5) * 88, z: (rng() - 0.5) * 88,
    w: 3 + rng() * 8, d: 3 + rng() * 7, r: rng() * Math.PI,
  }));
})();

/* ─── Wall segments ─── */
const WALL_MAT_COLOR = "#7a6a4a";
const WALL_CAP_COLOR = "#9a8a5a";

function Walls() {
  const sides = useMemo(() => [
    { pos: [0,          WALL_H / 2,  WALL_HALF] as [number,number,number], size: [MAP_SIZE + 1, WALL_H, 1] as [number,number,number] },
    { pos: [0,          WALL_H / 2, -WALL_HALF] as [number,number,number], size: [MAP_SIZE + 1, WALL_H, 1] as [number,number,number] },
    { pos: [ WALL_HALF, WALL_H / 2, 0] as [number,number,number],          size: [1, WALL_H, MAP_SIZE + 1] as [number,number,number] },
    { pos: [-WALL_HALF, WALL_H / 2, 0] as [number,number,number],          size: [1, WALL_H, MAP_SIZE + 1] as [number,number,number] },
  ], []);

  const caps = useMemo(() => [
    { pos: [0,          WALL_H + 0.3,  WALL_HALF] as [number,number,number], size: [MAP_SIZE + 1.6, 0.6, 1.6] as [number,number,number] },
    { pos: [0,          WALL_H + 0.3, -WALL_HALF] as [number,number,number], size: [MAP_SIZE + 1.6, 0.6, 1.6] as [number,number,number] },
    { pos: [ WALL_HALF, WALL_H + 0.3, 0] as [number,number,number],          size: [1.6, 0.6, MAP_SIZE + 1.6] as [number,number,number] },
    { pos: [-WALL_HALF, WALL_H + 0.3, 0] as [number,number,number],          size: [1.6, 0.6, MAP_SIZE + 1.6] as [number,number,number] },
  ], []);

  // Decorative battlement merlon blocks on top of each wall
  const merlons = useMemo(() => {
    const result: { pos: [number,number,number]; rot: number }[] = [];
    const count = 20;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * MAP_SIZE - WALL_HALF + MAP_SIZE / count / 2;
      result.push({ pos: [t, WALL_H + 0.9,  WALL_HALF], rot: 0 });
      result.push({ pos: [t, WALL_H + 0.9, -WALL_HALF], rot: 0 });
      result.push({ pos: [ WALL_HALF, WALL_H + 0.9, t], rot: 0 });
      result.push({ pos: [-WALL_HALF, WALL_H + 0.9, t], rot: 0 });
    }
    return result;
  }, []);

  return (
    <group>
      {sides.map((s, i) => (
        <mesh key={i} position={s.pos} castShadow receiveShadow>
          <boxGeometry args={s.size} />
          <meshStandardMaterial color={WALL_MAT_COLOR} roughness={0.92} />
        </mesh>
      ))}
      {caps.map((c, i) => (
        <mesh key={i} position={c.pos} castShadow>
          <boxGeometry args={c.size} />
          <meshStandardMaterial color={WALL_CAP_COLOR} roughness={0.88} />
        </mesh>
      ))}
      {merlons.filter((_, i) => i % 2 === 0).map((m, i) => (
        <mesh key={i} position={m.pos} castShadow>
          <boxGeometry args={[1.2, 1.0, 1.2]} />
          <meshStandardMaterial color={WALL_CAP_COLOR} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

export default function Terrain() {
  return (
    <group>
      {/* Ground plane */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[MAP_SIZE, MAP_SIZE, 1, 1]} />
        <meshStandardMaterial color="#4a8c3f" roughness={0.9} />
      </mesh>

      {/* Dark grass patches */}
      {PATCHES.map((p, i) => (
        <mesh key={i} receiveShadow rotation={[-Math.PI / 2, p.r, 0]} position={[p.x, 0.005, p.z]}>
          <planeGeometry args={[p.w, p.d]} />
          <meshStandardMaterial color="#3a7230" roughness={0.9} />
        </mesh>
      ))}

      {/* 3D grass blades */}
      <GrassField />

      {/* Flowers */}
      {FLOWERS.map((f, i) => (
        <group key={i} position={[f.x, 0, f.z]}>
          <mesh position={[0, 0.09, 0]} castShadow>
            <boxGeometry args={[0.015, 0.18, 0.015]} />
            <meshStandardMaterial color="#2d6e20" />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[f.s * 2.2, f.s * 0.9, f.s * 0.9]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[f.s * 2.2, f.s * 0.9, f.s * 0.9]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[f.s, f.s, f.s]} />
            <meshStandardMaterial color="#ffee44" />
          </mesh>
        </group>
      ))}

      {/* Solid walls */}
      <Walls />
    </group>
  );
}
