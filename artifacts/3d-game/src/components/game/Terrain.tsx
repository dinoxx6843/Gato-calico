import { useMemo } from "react";
import * as THREE from "three";

const MAP_SIZE = 100;

export default function Terrain() {
  const grassColor = "#4a8c3f";
  const darkGrassColor = "#3a7230";

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(MAP_SIZE, MAP_SIZE, 20, 20);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getY(i);
      // gentle undulation
      const height =
        Math.sin(x * 0.15) * 0.3 +
        Math.cos(z * 0.12) * 0.25 +
        Math.sin((x + z) * 0.08) * 0.2;
      pos.setZ(i, height);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Patches of darker grass for variety
  const grassPatches = useMemo(() => {
    const patches = [];
    const rng = mulberry32(42);
    for (let i = 0; i < 40; i++) {
      patches.push({
        x: (rng() - 0.5) * 90,
        z: (rng() - 0.5) * 90,
        r: 1.5 + rng() * 4,
        angle: rng() * Math.PI * 2,
      });
    }
    return patches;
  }, []);

  // Flowers
  const flowers = useMemo(() => {
    const arr = [];
    const rng = mulberry32(99);
    const colors = ["#ff4466", "#ffcc00", "#ff8800", "#cc44ff", "#44aaff", "#ffffff"];
    for (let i = 0; i < 120; i++) {
      arr.push({
        x: (rng() - 0.5) * 90,
        z: (rng() - 0.5) * 90,
        color: colors[Math.floor(rng() * colors.length)],
        scale: 0.06 + rng() * 0.08,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Main terrain */}
      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        geometry={geometry}
      >
        <meshStandardMaterial color={grassColor} roughness={0.9} />
      </mesh>

      {/* Darker grass patches */}
      {grassPatches.map((p, i) => (
        <mesh
          key={i}
          receiveShadow
          rotation={[-Math.PI / 2, 0, p.angle]}
          position={[p.x, 0.01, p.z]}
        >
          <circleGeometry args={[p.r, 10]} />
          <meshStandardMaterial color={darkGrassColor} roughness={0.9} />
        </mesh>
      ))}

      {/* Flowers */}
      {flowers.map((f, i) => (
        <group key={i} position={[f.x, 0.12, f.z]}>
          <mesh>
            <sphereGeometry args={[f.scale, 6, 6]} />
            <meshStandardMaterial color={f.color} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.18, 4]} />
            <meshStandardMaterial color="#2d6e20" />
          </mesh>
        </group>
      ))}

      {/* Border fence posts */}
      {Array.from({ length: 20 }, (_, i) => {
        const t = (i / 20) * 100 - 50;
        return [
          <mesh key={`fn${i}`} position={[t, 0.5, -50]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 1, 6]} />
            <meshStandardMaterial color="#8b6914" roughness={0.95} />
          </mesh>,
          <mesh key={`fs${i}`} position={[t, 0.5, 50]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 1, 6]} />
            <meshStandardMaterial color="#8b6914" roughness={0.95} />
          </mesh>,
          <mesh key={`fe${i}`} position={[50, 0.5, t]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 1, 6]} />
            <meshStandardMaterial color="#8b6914" roughness={0.95} />
          </mesh>,
          <mesh key={`fw${i}`} position={[-50, 0.5, t]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 1, 6]} />
            <meshStandardMaterial color="#8b6914" roughness={0.95} />
          </mesh>,
        ];
      })}
    </group>
  );
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
