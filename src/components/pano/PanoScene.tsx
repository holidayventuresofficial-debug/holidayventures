import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { PanoPointer } from "./PanoViewer";

function Sphere({ src }: { src: string }) {
  const tex = useLoader(THREE.TextureLoader, src);
  tex.colorSpace = THREE.SRGBColorSpace;
  return <mesh scale={[-1, 1, 1]}><sphereGeometry args={[50, 64, 40]} /><meshBasicMaterial map={tex} side={THREE.BackSide} toneMapped={false} /></mesh>;
}

function CameraRig({ pointer }: { pointer: RefObject<PanoPointer> }) {
  const yaw = useRef(0);
  const pitch = useRef(0);
  useFrame(({ camera }, dt) => {
    const p = pointer.current;
    const targetYaw = p.active ? -p.x * 1.65 : yaw.current + Math.min(dt, 0.05) * 0.055;
    const targetPitch = p.active ? -p.y * 0.75 : pitch.current * 0.96;
    const ease = 1 - Math.exp(-Math.min(dt, 0.05) * 5);
    yaw.current = THREE.MathUtils.lerp(yaw.current, targetYaw, p.active ? ease : 1);
    pitch.current = THREE.MathUtils.lerp(pitch.current, targetPitch, ease);
    camera.rotation.set(pitch.current, yaw.current, 0, "YXZ");
  });
  return null;
}

export default function PanoScene({ src, pointer }: { src: string; pointer: RefObject<PanoPointer> }) {
  return (
    <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}><Sphere src={src} /></Suspense>
      <CameraRig pointer={pointer} />
    </Canvas>
  );
}
