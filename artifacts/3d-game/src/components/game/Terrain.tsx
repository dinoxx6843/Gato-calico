import { useRef, useEffect, useMemo } from "react";
import type { ReactElement } from "react";
import * as THREE from "three";

const MAP_SIZE  = 200;
const WALL_H    = 9;
const WALL_HALF = 100;
const GATE_HALF_X = 5;    // gate opening ±5 on south wall

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─── 3-D grass blades (3 shades, varied heights) ──── */
const GRASS_COUNT = 1400;

function GrassField() {
  const bladeARef = useRef<THREE.InstancedMesh>(null);
  const bladeBRef = useRef<THREE.InstancedMesh>(null);
  const bladeCRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const rng   = mulberry32(77);
    const dummy = new THREE.Object3D();
    const a = bladeARef.current, b = bladeBRef.current, c = bladeCRef.current;
    if (!a || !b || !c) return;

    // Path exclusion zones (dirt paths — keep grass off paths)
    const onPath = (x: number, z: number) => {
      if (Math.abs(x) < 2.4 && z > -50 && z < 96) return true;  // N-S path
      if (Math.abs(z) < 2.4 && x > -50 && x < 50) return true;  // E-W path
      return false;
    };

    let ai = 0, bi = 0, ci = 0;
    for (let iter = 0; iter < GRASS_COUNT * 3 && (ai + bi + ci) < GRASS_COUNT * 3; iter++) {
      const x    = (rng() - 0.5) * 192;
      const z    = (rng() - 0.5) * 192;
      if (onPath(x, z)) continue;
      const s    = 0.6 + rng() * 0.9;
      const rotY = rng() * Math.PI;
      const kind = Math.floor(rng() * 3);

      const mesh = kind === 0 ? a : kind === 1 ? b : c;
      const idx  = kind === 0 ? ai++ : kind === 1 ? bi++ : ci++;
      if (idx >= GRASS_COUNT) continue;

      dummy.position.set(x, 0.12 * s, z);
      dummy.rotation.set(rng() * 0.12, rotY, rng() * 0.08);
      dummy.scale.set(s, s * (0.9 + rng() * 0.4), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    }
    a.instanceMatrix.needsUpdate = true;
    b.instanceMatrix.needsUpdate = true;
    c.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh ref={bladeARef} args={[undefined, undefined, GRASS_COUNT]} castShadow>
        <boxGeometry args={[0.075, 0.28, 0.016]} />
        <meshStandardMaterial color="#3aaa28" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={bladeBRef} args={[undefined, undefined, GRASS_COUNT]} castShadow>
        <boxGeometry args={[0.075, 0.24, 0.016]} />
        <meshStandardMaterial color="#2d9020" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={bladeCRef} args={[undefined, undefined, GRASS_COUNT]} castShadow>
        <boxGeometry args={[0.068, 0.32, 0.016]} />
        <meshStandardMaterial color="#46ba34" roughness={0.88} />
      </instancedMesh>
    </>
  );
}

/* ─── Flower patches ────────────────────────────────── */
const FLOWERS = (() => {
  const rng = mulberry32(99);
  const colors = ["#ff4466","#ffcc00","#ff8800","#cc44ff","#44aaff","#ffffff","#ff0088","#ffee22","#ff66bb"];
  return Array.from({ length: 160 }, () => ({
    x: (rng() - 0.5) * 185, z: (rng() - 0.5) * 185,
    color: colors[Math.floor(rng() * colors.length)],
    s: 0.055 + rng() * 0.085,
  }));
})();

/* ─── Ground color patches ───────────────────────────── */
const PATCHES = (() => {
  const rng = mulberry32(42);
  return Array.from({ length: 55 }, () => ({
    x: (rng() - 0.5) * 188, z: (rng() - 0.5) * 188,
    w: 4 + rng() * 14, d: 4 + rng() * 12, r: rng() * Math.PI,
    dark: rng() > 0.4,
  }));
})();

/* ─── Dirt paths ────────────────────────────────────── */
function Paths() {
  const DIRT  = "#b08850";
  const DIRT2 = "#c09860";
  return (
    <group>
      {/* Main N-S road — from village sign to south gate */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0, 0.003, 28]}>
        <planeGeometry args={[4.5, 68]} />
        <meshStandardMaterial color={DIRT} roughness={0.92} />
      </mesh>
      {/* Stone/gravel in village center circle */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0, 0.004, 0]}>
        <circleGeometry args={[14, 12]} />
        <meshStandardMaterial color="#c0a870" roughness={0.88} />
      </mesh>
      {/* E-W road */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0, 0.003, 0]}>
        <planeGeometry args={[80, 4.5]} />
        <meshStandardMaterial color={DIRT} roughness={0.92} />
      </mesh>
      {/* Branch to cottage */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,-Math.PI/5]} position={[-17, 0.003, -22]}>
        <planeGeometry args={[3, 14]} />
        <meshStandardMaterial color={DIRT2} roughness={0.93} />
      </mesh>
      {/* Branch to tavern */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,Math.PI/6]} position={[17, 0.003, -20]}>
        <planeGeometry args={[3, 12]} />
        <meshStandardMaterial color={DIRT2} roughness={0.93} />
      </mesh>
      {/* Branch to barn (north) */}
      <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[2, 0.003, -30]}>
        <planeGeometry args={[3.5, 10]} />
        <meshStandardMaterial color={DIRT2} roughness={0.93} />
      </mesh>
      {/* Path edging (stones along main path) */}
      {Array.from({ length: 16 }, (_, i) => {
        const z = -32 + i * 8;
        return (
          <group key={i}>
            <mesh position={[-2.8, 0.04, z]} receiveShadow>
              <boxGeometry args={[0.55, 0.08, 0.55]} />
              <meshStandardMaterial color="#a09070" roughness={0.9} />
            </mesh>
            <mesh position={[2.8, 0.04, z]} receiveShadow>
              <boxGeometry args={[0.55, 0.08, 0.55]} />
              <meshStandardMaterial color="#a09070" roughness={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ─── Mountains (voxel-style) ────────────────────────── */
const MOUNTAIN_DEFS = [
  { x: -85, z: -75,  h: 22, base: 18, color: "#6a7080" },
  { x: -68, z: -82,  h: 17, base: 14, color: "#7a8090" },
  { x:  80, z: -80,  h: 25, base: 20, color: "#5a6070" },
  { x:  92, z: -60,  h: 15, base: 12, color: "#7a8090" },
  { x: -90, z:  70,  h: 19, base: 16, color: "#6a7080" },
  { x:  82, z:  75,  h: 21, base: 17, color: "#6a7080" },
  { x:  -5, z: -85,  h: 28, base: 22, color: "#5a6070" },
  { x:  20, z: -90,  h: 18, base: 15, color: "#7a8090" },
  { x: -50, z: -90,  h: 14, base: 12, color: "#8a9098" },
  { x:  60, z: -88,  h: 16, base: 13, color: "#8a9098" },
];

function Mountains() {
  return (
    <group>
      {MOUNTAIN_DEFS.map((m, mi) => {
        const layers = Math.ceil(m.h / 3.5);
        const snow = "#e8eef5";
        return (
          <group key={mi} position={[m.x, 0, m.z]}>
            {Array.from({ length: layers }, (_, li) => {
              const t    = li / layers;
              const size = m.base * (1 - t * 0.82);
              const y    = li * 3.5 + size * 0.5 * 0.6;
              const col  = li >= layers - 2 ? snow : m.color;
              return (
                <mesh key={li} position={[0, y, 0]} castShadow>
                  <boxGeometry args={[size, size * 0.55, size]} />
                  <meshStandardMaterial color={col} roughness={0.92} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

/* ─── Walls with south gate ──────────────────────────── */
const WALL_COL = "#7a6a4a";
const WALL_CAP = "#9a8a5a";
const GATE_COL = "#5a4830";

function Walls() {
  const SOUTH_SEG = (MAP_SIZE - GATE_HALF_X * 2) / 2; // 95 each side
  const SEG_OFF   = GATE_HALF_X + SOUTH_SEG / 2;      // center of each half

  // Battlement merlons along each wall
  const merlonCount = 28;

  return (
    <group>
      {/* ── NORTH wall — full ── */}
      <mesh position={[0, WALL_H/2, -WALL_HALF]} castShadow receiveShadow>
        <boxGeometry args={[MAP_SIZE+1, WALL_H, 1.2]} />
        <meshStandardMaterial color={WALL_COL} roughness={0.92} />
      </mesh>
      <mesh position={[0, WALL_H+0.3, -WALL_HALF]} castShadow>
        <boxGeometry args={[MAP_SIZE+1.8, 0.6, 1.8]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.88} />
      </mesh>

      {/* ── EAST wall — full ── */}
      <mesh position={[WALL_HALF, WALL_H/2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, WALL_H, MAP_SIZE+1]} />
        <meshStandardMaterial color={WALL_COL} roughness={0.92} />
      </mesh>
      <mesh position={[WALL_HALF, WALL_H+0.3, 0]} castShadow>
        <boxGeometry args={[1.8, 0.6, MAP_SIZE+1.8]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.88} />
      </mesh>

      {/* ── WEST wall — full ── */}
      <mesh position={[-WALL_HALF, WALL_H/2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, WALL_H, MAP_SIZE+1]} />
        <meshStandardMaterial color={WALL_COL} roughness={0.92} />
      </mesh>
      <mesh position={[-WALL_HALF, WALL_H+0.3, 0]} castShadow>
        <boxGeometry args={[1.8, 0.6, MAP_SIZE+1.8]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.88} />
      </mesh>

      {/* ── SOUTH wall — LEFT segment (x from -100 to -GATE_HALF_X) ── */}
      <mesh position={[-SEG_OFF, WALL_H/2, WALL_HALF]} castShadow receiveShadow>
        <boxGeometry args={[SOUTH_SEG, WALL_H, 1.2]} />
        <meshStandardMaterial color={WALL_COL} roughness={0.92} />
      </mesh>
      <mesh position={[-SEG_OFF, WALL_H+0.3, WALL_HALF]} castShadow>
        <boxGeometry args={[SOUTH_SEG+0.6, 0.6, 1.8]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.88} />
      </mesh>

      {/* ── SOUTH wall — RIGHT segment (x from GATE_HALF_X to 100) ── */}
      <mesh position={[SEG_OFF, WALL_H/2, WALL_HALF]} castShadow receiveShadow>
        <boxGeometry args={[SOUTH_SEG, WALL_H, 1.2]} />
        <meshStandardMaterial color={WALL_COL} roughness={0.92} />
      </mesh>
      <mesh position={[SEG_OFF, WALL_H+0.3, WALL_HALF]} castShadow>
        <boxGeometry args={[SOUTH_SEG+0.6, 0.6, 1.8]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.88} />
      </mesh>

      {/* ── GATE STRUCTURE ── */}
      {/* Left gate tower */}
      <mesh position={[-GATE_HALF_X - 1.2, WALL_H * 0.7, WALL_HALF]} castShadow>
        <boxGeometry args={[2.4, WALL_H * 1.4, 3.0]} />
        <meshStandardMaterial color={GATE_COL} roughness={0.88} />
      </mesh>
      {/* Right gate tower */}
      <mesh position={[GATE_HALF_X + 1.2, WALL_H * 0.7, WALL_HALF]} castShadow>
        <boxGeometry args={[2.4, WALL_H * 1.4, 3.0]} />
        <meshStandardMaterial color={GATE_COL} roughness={0.88} />
      </mesh>
      {/* Tower caps */}
      <mesh position={[-GATE_HALF_X - 1.2, WALL_H * 1.4 + 0.6, WALL_HALF]} castShadow>
        <boxGeometry args={[3.0, 0.7, 3.6]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.85} />
      </mesh>
      <mesh position={[GATE_HALF_X + 1.2, WALL_H * 1.4 + 0.6, WALL_HALF]} castShadow>
        <boxGeometry args={[3.0, 0.7, 3.6]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.85} />
      </mesh>
      {/* Tower top merlons */}
      {([-1.8, -0.6, 0.6, 1.8] as number[]).map((ox, i) => (
        <group key={i}>
          <mesh position={[-GATE_HALF_X - 1.2 + ox, WALL_H*1.4+1.15, WALL_HALF]} castShadow>
            <boxGeometry args={[0.8, 0.9, 0.8]} /><meshStandardMaterial color={WALL_CAP} />
          </mesh>
          <mesh position={[GATE_HALF_X + 1.2 + ox, WALL_H*1.4+1.15, WALL_HALF]} castShadow>
            <boxGeometry args={[0.8, 0.9, 0.8]} /><meshStandardMaterial color={WALL_CAP} />
          </mesh>
        </group>
      ))}
      {/* Archway over gate — header */}
      <mesh position={[0, WALL_H - 1.5, WALL_HALF]} castShadow>
        <boxGeometry args={[GATE_HALF_X * 2, 2.2, 1.6]} />
        <meshStandardMaterial color={GATE_COL} roughness={0.86} />
      </mesh>
      {/* Gate keystone */}
      <mesh position={[0, WALL_H - 0.3, WALL_HALF + 0.65]} castShadow>
        <boxGeometry args={[1.4, 0.9, 0.4]} />
        <meshStandardMaterial color={WALL_CAP} roughness={0.82} />
      </mesh>
      {/* Gate doors — wooden planks, slightly ajar */}
      <mesh position={[-2.2, 3.5, WALL_HALF + 0.2]} rotation={[0, -0.25, 0]} castShadow>
        <boxGeometry args={[4.0, 7.0, 0.28]} />
        <meshStandardMaterial color="#6a4820" roughness={0.88} />
      </mesh>
      <mesh position={[2.2, 3.5, WALL_HALF + 0.2]} rotation={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[4.0, 7.0, 0.28]} />
        <meshStandardMaterial color="#6a4820" roughness={0.88} />
      </mesh>
      {/* Door planks detail */}
      {([-2.5, -1.2, 0.1, 1.4, 2.7] as number[]).map((dy, i) => (
        <group key={i}>
          <mesh position={[-2.2, dy + 3.5, WALL_HALF + 0.35]}>
            <boxGeometry args={[3.6, 0.22, 0.06]} /><meshStandardMaterial color="#5a3818" roughness={0.9} />
          </mesh>
          <mesh position={[2.2, dy + 3.5, WALL_HALF + 0.35]}>
            <boxGeometry args={[3.6, 0.22, 0.06]} /><meshStandardMaterial color="#5a3818" roughness={0.9} />
          </mesh>
        </group>
      ))}
      {/* Door handles */}
      <mesh position={[-0.5, 3.5, WALL_HALF + 0.5]} castShadow>
        <boxGeometry args={[0.3, 0.3, 0.3]} /><meshStandardMaterial color="#c09040" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0.5, 3.5, WALL_HALF + 0.5]} castShadow>
        <boxGeometry args={[0.3, 0.3, 0.3]} /><meshStandardMaterial color="#c09040" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* Torches on gate towers */}
      {([-1, 1] as number[]).map((side, i) => (
        <group key={i} position={[(GATE_HALF_X + 0.2) * side, 5.5, WALL_HALF + 1.65]}>
          <mesh castShadow><boxGeometry args={[0.22, 0.8, 0.22]} /><meshStandardMaterial color="#7a4820" roughness={0.9} /></mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.36, 0.42, 0.36]} /><meshStandardMaterial color="#8a6030" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.82, 0]}>
            <boxGeometry args={[0.22, 0.28, 0.22]} />
            <meshStandardMaterial color="#ff8820" emissive="#ff6010" emissiveIntensity={2.5} />
          </mesh>
          <pointLight position={[0, 1.0, 0]} color="#ff8820" intensity={1.4} distance={9} />
        </group>
      ))}

      {/* Merlons on all walls */}
      {useMemo(() => {
        const items: ReactElement[] = [];
        for (let i = 0; i < merlonCount; i++) {
          const t = (i / merlonCount) * MAP_SIZE - WALL_HALF + MAP_SIZE / merlonCount / 2;
          if (i % 2 === 0) {
            items.push(
              <mesh key={`n${i}`} position={[t, WALL_H + 0.95, -WALL_HALF]} castShadow>
                <boxGeometry args={[1.4, 1.1, 1.4]} /><meshStandardMaterial color={WALL_CAP} />
              </mesh>,
              <mesh key={`e${i}`} position={[WALL_HALF, WALL_H + 0.95, t]} castShadow>
                <boxGeometry args={[1.4, 1.1, 1.4]} /><meshStandardMaterial color={WALL_CAP} />
              </mesh>,
              <mesh key={`w${i}`} position={[-WALL_HALF, WALL_H + 0.95, t]} castShadow>
                <boxGeometry args={[1.4, 1.1, 1.4]} /><meshStandardMaterial color={WALL_CAP} />
              </mesh>,
            );
            // South wall merlons — skip gate area
            if (Math.abs(t) > GATE_HALF_X + 3) {
              items.push(
                <mesh key={`s${i}`} position={[t, WALL_H + 0.95, WALL_HALF]} castShadow>
                  <boxGeometry args={[1.4, 1.1, 1.4]} /><meshStandardMaterial color={WALL_CAP} />
                </mesh>
              );
            }
          }
        }
        return items;
      }, [])}
    </group>
  );
}

export default function Terrain() {
  return (
    <group>
      {/* Ground base */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[MAP_SIZE, MAP_SIZE, 1, 1]} />
        <meshStandardMaterial color="#4a8c3f" roughness={0.92} />
      </mesh>

      {/* Ground color patches */}
      {PATCHES.map((p, i) => (
        <mesh key={i} receiveShadow rotation={[-Math.PI/2, p.r, 0]} position={[p.x, 0.004, p.z]}>
          <planeGeometry args={[p.w, p.d]} />
          <meshStandardMaterial color={p.dark ? "#3a7230" : "#58a048"} roughness={0.92} />
        </mesh>
      ))}

      {/* Paths */}
      <Paths />

      {/* 3D grass blades */}
      <GrassField />

      {/* Flowers */}
      {FLOWERS.map((f, i) => (
        <group key={i} position={[f.x, 0, f.z]}>
          <mesh position={[0, 0.09, 0]} castShadow>
            <boxGeometry args={[0.014, 0.2, 0.014]} />
            <meshStandardMaterial color="#2d6e20" />
          </mesh>
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[f.s * 2.4, f.s, f.s]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          <mesh position={[0, 0.21, 0]} rotation={[0, Math.PI/2, 0]}>
            <boxGeometry args={[f.s * 2.4, f.s, f.s]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[f.s, f.s, f.s]} />
            <meshStandardMaterial color="#ffee44" emissive="#aa8800" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Mountains */}
      <Mountains />

      {/* Walls + Gate */}
      <Walls />
    </group>
  );
}
