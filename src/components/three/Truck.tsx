import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

const shapes: Record<string, { bed: number; height: number; closed: boolean; color: string }> = {
  "chhota-hathi": { bed: 1.8, height: 0.45, closed: false, color: "#FF7A1A" },
  supercarry: { bed: 2, height: 0.45, closed: false, color: "#1E9BFF" },
  "al-pickup": { bed: 2.4, height: 0.55, closed: false, color: "#e8edf5" },
  "eicher-19": { bed: 3.4, height: 1.4, closed: true, color: "#FF7A1A" },
};

type V = [number, number, number];
function Box({ size, at, color }: { size: V; at: V; color: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} flatShading />
    </mesh>
  );
}

function Glb({ path }: { path: string }) {
  const { scene } = useGLTF(path, false);
  return <primitive object={scene.clone()} />;
}

export default function Truck({ id, modelPath, moving = false }: { id: string; modelPath?: string | null; moving?: boolean }) {
  const wheels = useRef<Group>(null);
  useFrame((_, d) => {
    if (moving) wheels.current?.children.forEach((w) => (w.rotation.z -= d * 6));
  });
  if (modelPath) return <Glb path={modelPath} />;

  const s = shapes[id] ?? shapes["al-pickup"];
  const total = s.bed + 1.15;
  const rear = -total / 2;
  const bedX = rear + s.bed / 2;
  const cabX = rear + s.bed + 0.65;
  const xs = [rear + 0.5, cabX + 0.1];

  return (
    <group>
      <Box size={[total, 0.2, 1.1]} at={[0.05, 0.45, 0]} color="#27344f" />
      <Box size={[1, 1.1, 1.25]} at={[cabX, 1.1, 0]} color={s.color} />
      <Box size={[0.05, 0.42, 1.05]} at={[cabX + 0.51, 1.35, 0]} color="#8fd0ff" />
      <Box size={[0.55, 0.4, 1.27]} at={[cabX + 0.08, 1.35, 0]} color="#8fd0ff" />
      <Box size={[s.bed, s.height, 1.3]} at={[bedX, 0.55 + s.height / 2, 0]} color={s.closed ? "#e8edf5" : s.color} />
      {!s.closed && <Box size={[0.7, 0.45, 0.8]} at={[bedX, 0.78 + s.height, 0]} color="#c48a52" />}
      <group ref={wheels}>
        {xs.flatMap((x) => [-0.65, 0.65].map((z) => (
          <group key={`${x}${z}`} position={[x, 0.33, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.33, 0.33, 0.22, 10]} />
              <meshStandardMaterial color="#05080f" flatShading />
            </mesh>
            <Box size={[0.3, 0.07, 0.25]} at={[0, 0, 0]} color="#cfd8ea" />
          </group>
        )))}
      </group>
    </group>
  );
}
