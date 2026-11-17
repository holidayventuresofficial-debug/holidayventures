import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function Sphere({ src }: { src: string }) {
  const tex = useLoader(THREE.TextureLoader, src);
  tex.colorSpace = THREE.SRGBColorSpace;
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[50, 64, 40]} />
      <meshBasicMaterial map={tex} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
}

export default function PanoScene({ src }: { src: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}><Sphere src={src} /></Suspense>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={-0.35} autoRotate autoRotateSpeed={0.3} enableDamping />
    </Canvas>
  );
}
