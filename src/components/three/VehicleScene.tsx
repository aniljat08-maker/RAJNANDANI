import { ReactNode, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bounds } from "@react-three/drei";
import { Group } from "three";
import Truck from "./Truck";

function Spin({ active, children }: { active: boolean; children: ReactNode }) {
  const g = useRef<Group>(null);
  useFrame((_, d) => { if (active && g.current) g.current.rotation.y += d * 1.2; });
  return <group ref={g}>{children}</group>;
}

export default function VehicleScene({ id, modelPath, active }: { id: string; modelPath: string | null; active: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "demand"} dpr={[1, 1.5]} camera={{ position: [4, 2.5, 5], fov: 35 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} />
      <pointLight position={[-3, 2, -2]} color="#1E9BFF" intensity={20} />
      <Bounds fit observe margin={1.25}>
        <Spin active={active}><Truck id={id} modelPath={modelPath} moving={active} /></Spin>
      </Bounds>
    </Canvas>
  );
}
