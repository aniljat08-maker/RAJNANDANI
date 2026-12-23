import { Canvas } from "@react-three/fiber";
import { Bounds } from "@react-three/drei";
import Truck from "./Truck";

export default function VehicleScene({ id, modelPath }: { id: string; modelPath: string | null }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [4, 2.5, 5], fov: 35 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 4]} intensity={1.8} />
      <Bounds fit observe margin={1.1}>
        <Truck id={id} modelPath={modelPath} />
      </Bounds>
    </Canvas>
  );
}
