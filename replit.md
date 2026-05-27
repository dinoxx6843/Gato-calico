# Cat Calico Adventure

Un juego 3D móvil donde controlas a Mochi, un gato calico que explora un mundo de campo con árboles.

## Run & Operate

- `pnpm --filter @workspace/3d-game run dev` — run the game (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Game: React + Three.js via @react-three/fiber + @react-three/drei
- Build: Vite

## Where things live

- `artifacts/3d-game/src/pages/MainMenu.tsx` — 3D main menu with animated title and cat
- `artifacts/3d-game/src/pages/Game.tsx` — Game canvas entry point
- `artifacts/3d-game/src/components/game/GameWorld.tsx` — Game world, physics, camera follow
- `artifacts/3d-game/src/components/game/CalicoCat.tsx` — Calico cat 3D model with walking animation
- `artifacts/3d-game/src/components/game/Terrain.tsx` — 100x100 grass field with flowers and fence
- `artifacts/3d-game/src/components/game/Trees.tsx` — 80 trees scattered on the map
- `artifacts/3d-game/src/components/game/MobileControls.tsx` — Virtual joystick for mobile
- `artifacts/3d-game/src/hooks/useMobileControls.ts` — Joystick state hook

## Important Notes

- WebGL doesn't work in the Replit preview sandbox. The game works on real devices or "Open in new tab".
- Three.js Clock deprecation warning is harmless.

## User preferences

_Populate as you build._
