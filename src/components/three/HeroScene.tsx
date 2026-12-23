import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Group } from "three";
import Truck from "./Truck";
import { heroModelPath } from "../../data/siteConfig";

function Road() {
  const dashes = useRef<Group>(null);
  useFrame((_, d) => {
    dashes.current?.children.forEach((m) => {
      m.position.x -= Math.min(d, 0.05) * 5;
      if (m.position.x < -8) m.position.x += 16;
    });
  });
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 3]} />
        <meshStandardMaterial color="#131c33" />
      </mesh>
      <group ref={dashes}>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh key={i} position={[-8 + i * 1.6, 0.01, 1.1]}>
            <boxGeometry args={[0.8, 0.01, 0.08]} />
            <meshBasicMaterial color="#FF7A1A" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const parcels: [number, number, number][] = [[-2.8, 2.2, -0.5], [2.6, 2.6, -1], [0.3, 3, -1.5]];

export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [4.5, 3, 5.5], fov: 42 }} onCreated={({ camera }) => camera.lookAt(0, 1, 0)}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 3]} intensity={1.8} />
      <pointLight position={[-4, 2, 2]} color="#1E9BFF" intensity={25} />
      <Road />
      <Truck id="al-pickup" modelPath={heroModelPath} moving />
      {parcels.map((p, i) => (
        <Float key={i} speed={2} floatIntensity={1.5} position={p}>
          <mesh>
            <boxGeometry args={[0.45, 0.45, 0.45]} />
            <meshStandardMaterial color="#c48a52" flatShading />
          </mesh>
        </Float>
      ))}
      <Sparkles count={60} scale={[10, 4, 4]} position={[0, 2, 0]} size={2.5} color="#8fd0ff" />
    </Canvas>
  );
}
