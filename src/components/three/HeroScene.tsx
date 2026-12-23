import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { AdditiveBlending, Group, ShaderMaterial } from "three";
import Truck from "./Truck";
import { heroModelPath } from "../../data/siteConfig";

function Dust() {
  const mat = useRef<ShaderMaterial>(null);
  const points = useMemo(() => Float32Array.from({ length: 900 }, (_, i) =>
    (Math.random() - 0.5) * [14, 5, 7][i % 3] + (i % 3 === 1 ? 2.5 : 0)), []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame((_, d) => { if (mat.current) mat.current.uniforms.uTime.value += d; });
  return (
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
      <shaderMaterial ref={mat} uniforms={uniforms} transparent depthWrite={false} blending={AdditiveBlending}
        vertexShader={`uniform float uTime; varying float vA;
          void main(){ vec3 p = position; p.x = mod(p.x - uTime * 0.6 + 7.0, 14.0) - 7.0;
            vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = 30.0 / -mv.z;
            vA = 0.4 + 0.3 * sin(uTime * 2.0 + position.z * 4.0); gl_Position = projectionMatrix * mv; }`}
        fragmentShader={`varying float vA;
          void main(){ float d = length(gl_PointCoord - 0.5);
            gl_FragColor = vec4(0.55, 0.8, 1.0, smoothstep(0.5, 0.0, d) * vA); }`} />
    </points>
  );
}

function World() {
  const dashes = useRef<Group>(null), truck = useRef<Group>(null);
  useFrame(({ camera, clock }, d) => {
    dashes.current?.children.forEach((m) => {
      m.position.x -= Math.min(d, 0.05) * 5;
      if (m.position.x < -8) m.position.x += 16;
    });
    const s = Math.min(window.scrollY / 500, 1);
    camera.position.set(4.5 - s * 2, 3 + s, 5.5);
    camera.lookAt(0, 1, 0);
    if (truck.current) {
      truck.current.rotation.y = s * 0.55;
      truck.current.position.y = Math.sin(clock.elapsedTime * 9) * 0.012;
    }
  });
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 3]} />
        <meshStandardMaterial color="#131c33" roughness={0.6} />
      </mesh>
      <group ref={dashes}>
        {Array.from({ length: 20 }, (_, i) => (
          <mesh key={i} position={[-8 + (i % 10) * 1.6, 0.01, i < 10 ? 1.1 : -1.1]}>
            <boxGeometry args={[0.8, 0.01, 0.08]} />
            <meshBasicMaterial color={i < 10 ? "#FF7A1A" : "#1E9BFF"} />
          </mesh>
        ))}
      </group>
      <group ref={truck}><Truck id="al-pickup" modelPath={heroModelPath} moving /></group>
    </>
  );
}

const parcels: [number, number, number][] = [[-2.8, 2.2, -0.5], [2.6, 2.6, -1], [0.3, 3, -1.5], [-1.6, 3.1, -2]];

export default function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className="h-full" role="img" aria-label="3D delivery truck on a road with floating parcels">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [4.5, 3, 5.5], fov: 42 }}>
        <fog attach="fog" args={["#0b1730", 8, 18]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 3]} intensity={1.6} />
        <pointLight position={[-4, 2, -2]} color="#1E9BFF" intensity={45} />
        <pointLight position={[3, 1.5, -2.5]} color="#FF7A1A" intensity={35} />
        <World />
        {parcels.map((p, i) => (
          <Float key={i} speed={2} floatIntensity={1.4} position={p}>
            <mesh>
              <boxGeometry args={[0.42, 0.42, 0.42]} />
              <meshStandardMaterial color="#c48a52" flatShading />
            </mesh>
            <mesh>
              <boxGeometry args={[0.09, 0.43, 0.43]} />
              <meshStandardMaterial color="#FF7A1A" />
            </mesh>
          </Float>
        ))}
        <Dust />
      </Canvas>
    </div>
  );
}
