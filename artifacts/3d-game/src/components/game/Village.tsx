import * as THREE from "three";

/* ─── Color palette ─────────────────────────────────── */
const STONE  = "#b8a080";
const STONE2 = "#a09070";
const WOOD   = "#8a5a30";
const WOOD2  = "#6a3f18";
const ROOF1  = "#8a3030";
const ROOF2  = "#6a2020";
const ROOF3  = "#5a7a30";
const WINDOW = "#aad8ff";
const DOOR   = "#4a2a10";
const THATCH = "#c8a040";
const CHIMNEY= "#707070";

/* ─── Helper components ─────────────────────────────── */
function Box({
  pos, size, color, rot
}: {
  pos: [number,number,number];
  size: [number,number,number];
  color: string;
  rot?: [number,number,number];
}) {
  return (
    <mesh position={pos} rotation={rot ?? [0,0,0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.88} />
    </mesh>
  );
}

/* ─── House 1 — Stone Cottage ─────────────────────────
   Position: (-22, 0, -25)                              */
function Cottage() {
  return (
    <group position={[-22, 0, -25]}>
      {/* Foundation */}
      <Box pos={[0, 0.2, 0]} size={[8, 0.4, 7]} color={STONE2} />
      {/* Walls */}
      <Box pos={[0, 1.8, 0]} size={[8, 3.2, 7]} color={STONE} />
      {/* Door */}
      <Box pos={[0, 0.9, 3.55]} size={[1.4, 2.0, 0.1]} color={DOOR} />
      {/* Door frame */}
      <Box pos={[0, 0.9, 3.6]} size={[1.7, 2.3, 0.08]} color={WOOD} />
      {/* Windows (front) */}
      <Box pos={[-2.6, 1.9, 3.56]} size={[1.2, 1.1, 0.1]} color={WINDOW} />
      <Box pos={[ 2.6, 1.9, 3.56]} size={[1.2, 1.1, 0.1]} color={WINDOW} />
      {/* Roof — peaked (3 stacked boxes) */}
      <Box pos={[0, 3.8, 0]}  size={[8.6, 0.6, 7.6]}  color={ROOF1} />
      <Box pos={[0, 4.5, 0]}  size={[6.8, 0.6, 5.8]}  color={ROOF1} />
      <Box pos={[0, 5.1, 0]}  size={[4.8, 0.6, 4.0]}  color={ROOF2} />
      <Box pos={[0, 5.65, 0]} size={[2.6, 0.6, 2.2]}  color={ROOF2} />
      <Box pos={[0, 6.1, 0]}  size={[1.0, 0.5, 0.9]}  color={ROOF2} />
      {/* Chimney */}
      <Box pos={[2.5, 4.6, -1.5]} size={[0.9, 2.8, 0.9]} color={CHIMNEY} />
      <Box pos={[2.5, 6.1, -1.5]} size={[1.2, 0.3, 1.2]} color="#505050" />
      {/* Steps */}
      <Box pos={[0, 0.12, 4.3]} size={[2.0, 0.24, 0.8]} color={STONE2} />
      {/* Name sign */}
      <Box pos={[0, 2.8, 3.62]} size={[2.6, 0.5, 0.06]} color={WOOD2} />
    </group>
  );
}

/* ─── House 2 — Tavern ────────────────────────────────
   Position: (18, 0, -22)                               */
function Tavern() {
  return (
    <group position={[18, 0, -22]} rotation={[0, Math.PI * 0.1, 0]}>
      <Box pos={[0, 0.2, 0]} size={[10, 0.4, 9]} color={STONE2} />
      {/* Lower floor — stone */}
      <Box pos={[0, 1.5, 0]} size={[10, 2.6, 9]} color={STONE} />
      {/* Upper floor — wood */}
      <Box pos={[0, 3.8, 0]} size={[10, 2.0, 9]} color={WOOD} />
      {/* Roof */}
      <Box pos={[0, 5.5, 0]} size={[11, 0.5, 10]}  color={WOOD2} />
      <Box pos={[0, 6.1, 0]} size={[8.5, 0.5, 7.5]} color={WOOD2} />
      <Box pos={[0, 6.6, 0]} size={[6.0, 0.5, 5.2]} color={ROOF2} />
      <Box pos={[0, 7.1, 0]} size={[3.5, 0.5, 3.0]} color={ROOF2} />
      <Box pos={[0, 7.5, 0]} size={[1.4, 0.5, 1.2]} color={ROOF2} />
      {/* Door */}
      <Box pos={[0, 1.2, 4.56]} size={[1.8, 2.6, 0.1]} color={DOOR} />
      <Box pos={[0, 1.2, 4.62]} size={[2.2, 2.9, 0.08]} color={WOOD2} />
      {/* Front windows — lower */}
      <Box pos={[-3.2, 1.5, 4.57]} size={[1.8, 1.4, 0.1]} color={WINDOW} />
      <Box pos={[ 3.2, 1.5, 4.57]} size={[1.8, 1.4, 0.1]} color={WINDOW} />
      {/* Front windows — upper */}
      <Box pos={[-3.2, 3.8, 4.57]} size={[1.6, 1.2, 0.1]} color={WINDOW} />
      <Box pos={[ 3.2, 3.8, 4.57]} size={[1.6, 1.2, 0.1]} color={WINDOW} />
      <Box pos={[0,   3.8, 4.57]} size={[1.6, 1.2, 0.1]} color={WINDOW} />
      {/* Tavern sign hanging */}
      <Box pos={[0, 4.1, 5.3]} size={[3.2, 0.7, 0.12]} color={WOOD} />
      <Box pos={[-1.8, 4.55, 5.3]} size={[0.15, 0.9, 0.12]} color={WOOD2} />
      <Box pos={[ 1.8, 4.55, 5.3]} size={[0.15, 0.9, 0.12]} color={WOOD2} />
      {/* Steps */}
      <Box pos={[0, 0.24, 5.1]} size={[3.0, 0.3, 1.2]} color={STONE2} />
      <Box pos={[0, 0.12, 5.7]} size={[2.4, 0.24, 0.6]} color={STONE2} />
    </group>
  );
}

/* ─── House 3 — Bakery ────────────────────────────────
   Position: (-18, 0, 12)                               */
function Bakery() {
  return (
    <group position={[-18, 0, 12]} rotation={[0, Math.PI * 0.85, 0]}>
      <Box pos={[0, 0.2, 0]} size={[7, 0.4, 6.5]} color={STONE2} />
      <Box pos={[0, 1.7, 0]} size={[7, 3.0, 6.5]} color="#d4c0a0" />
      {/* Thatched roof */}
      <Box pos={[0, 3.6, 0]}  size={[7.8, 0.5, 7.2]}  color={THATCH} />
      <Box pos={[0, 4.2, 0]}  size={[6.0, 0.5, 5.5]}  color={"#b08830"} />
      <Box pos={[0, 4.7, 0]}  size={[4.2, 0.5, 3.8]}  color={"#988020"} />
      <Box pos={[0, 5.15, 0]} size={[2.4, 0.5, 2.1]}  color={"#808018"} />
      <Box pos={[0, 5.55, 0]} size={[0.9, 0.4, 0.8]}  color={"#605a10"} />
      {/* Chimney (wide bakery chimney) */}
      <Box pos={[1.8, 3.8, -1.5]} size={[1.4, 3.4, 1.4]} color={CHIMNEY} />
      <Box pos={[1.8, 5.6, -1.5]} size={[1.8, 0.35, 1.8]} color="#404040" />
      {/* Door */}
      <Box pos={[0, 1.0, 3.28]} size={[1.3, 2.0, 0.1]} color={DOOR} />
      {/* Display window (big front window) */}
      <Box pos={[2.2, 1.5, 3.3]} size={[1.8, 1.6, 0.1]} color={WINDOW} />
      {/* Window frame */}
      <Box pos={[2.2, 1.5, 3.36]} size={[2.0, 1.8, 0.06]} color={WOOD2} />
      {/* Awning */}
      <Box pos={[0, 2.2, 3.8]} size={[5.5, 0.15, 1.2]} color="#e04020" rot={[-0.3,0,0]} />
    </group>
  );
}

/* ─── House 4 — General Store ─────────────────────────
   Position: (22, 0, 14)                                */
function Store() {
  return (
    <group position={[22, 0, 14]} rotation={[0, -Math.PI * 0.2, 0]}>
      <Box pos={[0, 0.2, 0]} size={[8.5, 0.4, 7.5]} color={STONE2} />
      <Box pos={[0, 1.9, 0]} size={[8.5, 3.4, 7.5]} color="#8090a0" />
      {/* Flat roof with parapet */}
      <Box pos={[0, 3.7, 0]}   size={[9.5, 0.4, 8.5]}  color="#606878" />
      <Box pos={[0, 4.1, 4.0]} size={[9.5, 0.8, 0.5]} color="#505868" />
      <Box pos={[0, 4.1, -4.0]}size={[9.5, 0.8, 0.5]} color="#505868" />
      <Box pos={[4.0, 4.1, 0]} size={[0.5, 0.8, 8.5]} color="#505868" />
      <Box pos={[-4.0, 4.1, 0]}size={[0.5, 0.8, 8.5]} color="#505868" />
      {/* Merlon top */}
      {([-3.5,-1.5,0.5,2.5] as number[]).map((x,i)=>(
        <Box key={i} pos={[x, 4.65, 4.28]} size={[1.2, 0.6, 0.5]} color="#505868" />
      ))}
      {/* Door */}
      <Box pos={[0, 1.2, 3.78]} size={[1.6, 2.4, 0.1]} color={DOOR} />
      <Box pos={[0, 1.2, 3.84]} size={[2.0, 2.7, 0.08]} color={WOOD} />
      {/* Windows */}
      <Box pos={[-2.8, 2.0, 3.79]} size={[2.0, 1.6, 0.1]} color={WINDOW} />
      <Box pos={[ 2.8, 2.0, 3.79]} size={[2.0, 1.6, 0.1]} color={WINDOW} />
      {/* Big sign */}
      <Box pos={[0, 3.2, 3.92]} size={[4.0, 0.75, 0.12]} color={WOOD} />
      {/* Steps */}
      <Box pos={[0, 0.24, 4.4]} size={[2.8, 0.3, 1.0]} color={STONE2} />
    </group>
  );
}

/* ─── House 5 — Barn / Large House ───────────────────
   Position: (2, 0, -38)                                */
function Barn() {
  return (
    <group position={[2, 0, -38]}>
      <Box pos={[0, 0.2, 0]} size={[12, 0.4, 8]} color={STONE2} />
      <Box pos={[0, 2.0, 0]} size={[12, 3.6, 8]} color={WOOD} />
      {/* Curved barn roof — stacked boxes */}
      <Box pos={[0, 4.0, 0]}  size={[12.6, 0.5, 8.6]} color={ROOF1} />
      <Box pos={[0, 4.7, 0]}  size={[11.0, 0.5, 7.2]} color={ROOF1} />
      <Box pos={[0, 5.3, 0]}  size={[9.0, 0.5, 5.6]}  color={ROOF2} />
      <Box pos={[0, 5.8, 0]}  size={[7.0, 0.5, 4.0]}  color={ROOF2} />
      <Box pos={[0, 6.3, 0]}  size={[4.8, 0.5, 2.5]}  color={ROOF2} />
      <Box pos={[0, 6.75, 0]} size={[2.4, 0.5, 1.2]}  color={ROOF2} />
      {/* Big barn door (double) */}
      <Box pos={[-1.0, 1.6, 4.08]} size={[2.0, 3.2, 0.12]} color={WOOD2} />
      <Box pos={[ 1.0, 1.6, 4.08]} size={[2.0, 3.2, 0.12]} color={WOOD2} />
      {/* Cross brace on doors */}
      <Box pos={[-1.0, 1.6, 4.15]} size={[1.8, 0.18, 0.1]} rot={[0,0,0.4]} color={WOOD} />
      <Box pos={[ 1.0, 1.6, 4.15]} size={[1.8, 0.18, 0.1]} rot={[0,0,-0.4]} color={WOOD} />
      {/* Loft window */}
      <Box pos={[0, 3.5, 4.1]} size={[2.0, 1.4, 0.12]} color={WINDOW} />
      {/* Side windows */}
      <Box pos={[-4.0, 2.2, 4.1]} size={[1.6, 1.2, 0.12]} color={WINDOW} />
      <Box pos={[ 4.0, 2.2, 4.1]} size={[1.6, 1.2, 0.12]} color={WINDOW} />
    </group>
  );
}

/* ─── Well ────────────────────────────────────────────
   Center of village square                             */
function Well() {
  return (
    <group position={[0, 0, 0]}>
      {/* Well base (ring) */}
      {([0, Math.PI/2, Math.PI, Math.PI*1.5] as number[]).map((r, i) => (
        <mesh key={i} position={[Math.cos(r)*1.1, 0.45, Math.sin(r)*1.1]} castShadow>
          <boxGeometry args={[0.55, 0.9, 0.55]} />
          <meshStandardMaterial color={STONE} roughness={0.9} />
        </mesh>
      ))}
      {/* Well interior (dark water) */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[1.4, 0.44, 1.4]} />
        <meshStandardMaterial color="#304858" roughness={0.9} />
      </mesh>
      {/* Coping */}
      {([0, Math.PI/2, Math.PI, Math.PI*1.5] as number[]).map((r, i) => (
        <mesh key={i} position={[Math.cos(r)*1.1, 0.95, Math.sin(r)*1.1]} castShadow>
          <boxGeometry args={[0.65, 0.16, 0.65]} />
          <meshStandardMaterial color={STONE2} roughness={0.88} />
        </mesh>
      ))}
      {/* Two wooden posts */}
      <mesh position={[-1.1, 1.8, 0]} castShadow>
        <boxGeometry args={[0.2, 1.8, 0.2]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      <mesh position={[ 1.1, 1.8, 0]} castShadow>
        <boxGeometry args={[0.2, 1.8, 0.2]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      {/* Crossbar */}
      <mesh position={[0, 2.75, 0]} castShadow>
        <boxGeometry args={[2.4, 0.2, 0.2]} />
        <meshStandardMaterial color={WOOD2} roughness={0.9} />
      </mesh>
      {/* Rope & bucket */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.06, 1.6, 0.06]} />
        <meshStandardMaterial color="#a09060" />
      </mesh>
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[0.4, 0.5, 0.4]} />
        <meshStandardMaterial color={WOOD2} roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ─── Village sign at entrance ───────────────────────── */
function VillageSign() {
  return (
    <group position={[0, 0, 32]}>
      <mesh position={[-1.8, 1.2, 0]} castShadow>
        <boxGeometry args={[0.22, 2.4, 0.22]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      <mesh position={[ 1.8, 1.2, 0]} castShadow>
        <boxGeometry args={[0.22, 2.4, 0.22]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <boxGeometry args={[4.4, 0.75, 0.22]} />
        <meshStandardMaterial color={WOOD2} roughness={0.88} />
      </mesh>
      {/* Decorative top pieces */}
      <mesh position={[-1.8, 2.65, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color={ROOF1} roughness={0.88} />
      </mesh>
      <mesh position={[ 1.8, 2.65, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color={ROOF1} roughness={0.88} />
      </mesh>
    </group>
  );
}

/* ─── Fence segments ─────────────────────────────────── */
function FenceLine({ x1, z1, x2, z2 }: { x1:number; z1:number; x2:number; z2:number }) {
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const angle = Math.atan2(x2 - x1, z2 - z1);
  const postCount = Math.round(len / 2.5);

  return (
    <group>
      {/* Rail */}
      <mesh position={[cx, 0.7, cz]} rotation={[0, angle, 0]} castShadow>
        <boxGeometry args={[0.1, 0.12, len]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      <mesh position={[cx, 0.35, cz]} rotation={[0, angle, 0]} castShadow>
        <boxGeometry args={[0.1, 0.12, len]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      {/* Posts */}
      {Array.from({ length: postCount }, (_, i) => {
        const t = (i + 0.5) / postCount;
        const px = x1 + (x2 - x1) * t;
        const pz = z1 + (z2 - z1) * t;
        return (
          <mesh key={i} position={[px, 0.5, pz]} castShadow>
            <boxGeometry args={[0.18, 1.0, 0.18]} />
            <meshStandardMaterial color={WOOD2} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─── Main Village export ─────────────────────────────── */
export default function Village() {
  return (
    <group>
      <Cottage />
      <Tavern />
      <Bakery />
      <Store />
      <Barn />
      <Well />
      <VillageSign />
      {/* Village fences around some gardens */}
      <FenceLine x1={-28} z1={-29} x2={-12} z2={-29} />
      <FenceLine x1={-12} z1={-29} x2={-12} z2={-20} />
      <FenceLine x1={14} z1={-26} x2={26} z2={-26} />
      <FenceLine x1={26} z1={-26} x2={26} z2={-17} />
    </group>
  );
}
