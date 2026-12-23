import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, Group, Vector3 } from "three";
import Truck from "./Truck";

function Route({ stage }: { stage: number }) {
  const truck = useRef<Group>(null), t = useRef(0);
  const curve = useMemo(() => new CatmullRomCurve3(
    [[-4, 0, 1], [-1.5, 0, -1], [1.5, 0, 1], [4, 0, -0.5]].map((p) => new Vector3(...p))), []);
  useFrame(({ camera }, d) => {
    camera.lookAt(0, 0, 0);
    t.current += (stage / 3 - t.current) * Math.min(1, d * 1.5);
    const u = Math.min(1, Math.max(0, t.current));
    const dir = curve.getTangentAt(u);
    truck.current?.position.copy(curve.getPointAt(u));
    if (truck.current) truck.current.rotation.y = Math.atan2(-dir.z, dir.x);
  });
  return (
    <>
      <mesh><tubeGeometry args={[curve, 80, 0.08, 8]} /><meshBasicMaterial color="#1E9BFF" /></mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={curve.getPointAt(i / 3)}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshBasicMaterial color={i <= stage ? "#FF7A1A" : "#43506e"} />
        </mesh>
      ))}
      <group ref={truck}><group scale={0.45}><Truck id="al-pickup" moving /></group></group>
    </>
  );
}

export default function RouteScene({ stage }: { stage: number }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 5, 6], fov: 42 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 6, 3]} intensity={1.6} />
      <Route stage={stage} />
    </Canvas>
  );
}
