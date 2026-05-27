import { TREE_DATA } from "@/lib/treeData";

export default function Trees() {
  return (
    <group>
      {TREE_DATA.map((tree, i) => (
        <group key={i} position={[tree.x, 0, tree.z]} rotation={[0, tree.rotation, 0]}>
          {/* Trunk */}
          <mesh position={[0, tree.trunkH / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[tree.trunkW, tree.trunkH, tree.trunkW]} />
            <meshStandardMaterial color={tree.trunkColor} roughness={0.95} />
          </mesh>

          {tree.type === "round" ? (
            <>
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
