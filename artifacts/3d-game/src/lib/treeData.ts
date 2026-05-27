// Deterministic shared tree data — 200×200 map, village core cleared.

export interface TreeDatum {
  x: number;
  z: number;
  trunkW: number;
  trunkH: number;
  canopyW: number;
  canopyH: number;
  canopyColor: string;
  trunkColor: string;
  type: "round" | "pine";
  rotation: number;
  collisionR: number;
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

// House positions to avoid (with radius)
const BLOCKED: Array<[number, number, number]> = [
  [-22, -25, 7], [18, -22, 7], [-18, 12, 7],
  [22, 14, 7], [2, -38, 8], [0, 0, 42],
];

function isBlocked(x: number, z: number) {
  for (const [bx, bz, br] of BLOCKED) {
    if (Math.hypot(x - bx, z - bz) < br) return true;
  }
  return false;
}

function buildTreeData(): TreeDatum[] {
  const rng = mulberry32(123);
  const canopyColors = ["#2d7a2d","#1e6b1e","#3a8a3a","#256025","#1a5c1a","#4a9a4a","#317531","#204a20"];
  const trunkColors  = ["#6b4c2a","#7a5c30","#5c3d1e","#8b6914"];
  const result: TreeDatum[] = [];

  for (let i = 0; i < 110; i++) {
    let x: number, z: number, attempts = 0;
    do {
      x = (rng() - 0.5) * 186;
      z = (rng() - 0.5) * 186;
      attempts++;
      // Keep out of village core (±42 from center) and blocked zones
    } while ((Math.abs(x) < 42 && Math.abs(z) < 42 || isBlocked(x, z)) && attempts < 30);

    const type: "round" | "pine" = rng() > 0.45 ? "round" : "pine";
    const trunkW = 0.26 + rng() * 0.16;
    result.push({
      x, z,
      trunkH: 1.6 + rng() * 2.4,
      trunkW,
      canopyW: 1.4 + rng() * 1.8,
      canopyH: 1.2 + rng() * 1.6,
      canopyColor: canopyColors[Math.floor(rng() * canopyColors.length)],
      trunkColor:  trunkColors [Math.floor(rng() * trunkColors.length)],
      type,
      rotation: rng() * Math.PI * 2,
      collisionR: trunkW / 2 + 0.5,
    });
  }
  return result;
}

export const TREE_DATA: TreeDatum[] = buildTreeData();
