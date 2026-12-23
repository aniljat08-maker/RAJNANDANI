import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Group } from "three";

function Parcel() {
  const g = useRef<Group>(null);
  useFrame(({ clock }) => {
    g.current?.rotation.set(0.45, clock.elapsedTime, 0);
  });
  return (
    <group ref={g}>
      <mesh><boxGeometry args={[1.6, 1.6, 1.6]} /><meshStandardMaterial color="#c48a52" flatShading /></mesh>
      <mesh><boxGeometry args={[0.3, 1.63, 1.63]} /><meshStandardMaterial color="#FF7A1A" /></mesh>
    </group>
  );
}

export default function ParcelScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 40 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Parcel />
    </Canvas>
  );
}
