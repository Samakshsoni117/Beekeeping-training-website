import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useRef } from "react";

function Bee({ progress }) {
  const ref = useRef();
  const { scene } = useGLTF("/models/bee.glb");

  useFrame(() => {
    const t = progress.current;
    ref.current.position.x = Math.sin(t * Math.PI) * 2;
    ref.current.position.y = 1 + Math.sin(t * 4) * 0.2;
    ref.current.position.z = -t * 3;
    ref.current.rotation.y += 0.01;
  });

  return <primitive ref={ref} object={scene} scale={0.4} />;
}

export default function BeeScene({ progress }) {
  return (
    <Canvas camera={{ position: [0, 2, 6], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Bee progress={progress} />
    </Canvas>
  );
}
