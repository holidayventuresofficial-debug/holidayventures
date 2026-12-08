import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { destinations, type Destination } from "@/data/destinations";

const R = 2;
const DEG = Math.PI / 180;
export function latLngToVec(lat: number, lng: number, r = R) {
  const phi = (90 - lat) * DEG;
  const theta = (lng + 180) * DEG;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

const atmosphereShader = {
  vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
  fragmentShader: `varying vec3 vN; void main(){ float i = pow(0.68 - dot(vN, vec3(0.0,0.0,1.0)), 3.0); gl_FragColor = vec4(0.55,0.85,0.9,1.0)*i; }`,
};

function Earth() {
  const [map, bump] = useLoader(THREE.TextureLoader, ["/textures/earth.jpg", "/textures/earth-topo.png"]) as [THREE.Texture, THREE.Texture];
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return (
    <mesh>
      <sphereGeometry args={[R, 96, 96]} />
      <meshStandardMaterial map={map} bumpMap={bump} bumpScale={0.25} roughness={0.9} metalness={0} emissive="#ffffff" emissiveMap={map} emissiveIntensity={0.3} />
    </mesh>
  );
}

function Pin({ d, onSelect, active }: { d: Destination; onSelect: (d: Destination | null) => void; active: boolean }) {
  const pos = useMemo(() => latLngToVec(d.lat, d.lng, R * 1.005), [d]);
  const label = useRef<HTMLDivElement>(null);
  const glow = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const world = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(), []);
  const { camera } = useThree();
  useFrame(({ clock }) => {
    if (!glow.current) return;
    glow.current.getWorldPosition(world);
    camDir.copy(camera.position).normalize();
    const facing = world.normalize().dot(camDir);
    const s = 1 + Math.sin(clock.elapsedTime * 2 + d.lng) * 0.25;
    glow.current.scale.setScalar(active ? 1.8 : s);
    if (label.current) {
      const o = facing > 0.25 && (active || hovered) ? Math.min(1, (facing - 0.25) * 3) : 0;
      label.current.style.opacity = String(o);
      label.current.style.pointerEvents = o > 0.3 ? "auto" : "none";
    }
  });
  return (
    <group position={pos}>
      <mesh ref={glow} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} onClick={(e) => { e.stopPropagation(); onSelect(d); }}>
        <sphereGeometry args={[0.016, 16, 16]} />
        <meshBasicMaterial color={active ? "#ffb27a" : "#E8541E"} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.034, 16, 16]} />
        <meshBasicMaterial color="#E8541E" transparent opacity={0.22} toneMapped={false} depthWrite={false} />
      </mesh>
      <Html center distanceFactor={7} zIndexRange={[20, 0]} style={{ transform: "translateY(-16px)" }}>
        <div ref={label} style={{ opacity: 0 }}>
          <button
            type="button"
            onMouseEnter={() => onSelect(d)}
            onClick={() => onSelect(d)}
            className={`whitespace-nowrap rounded-full px-1.5 py-0.5 text-[7px] font-medium shadow-soft transition-colors duration-300 ${active ? "bg-accent text-accent-foreground" : "glass-dark text-cream hover:bg-accent"}`}
          >
            {d.name}
          </button>
        </div>
      </Html>
    </group>
  );
}

function GlobeGroup({ onSelect, active, idleRotate }: { onSelect: (d: Destination | null) => void; active: string | null; idleRotate: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && idleRotate && !active) g.current.rotation.y += Math.min(dt, 0.05) * 0.05;
  });
  return (
    <group ref={g} rotation={[0.25, -130 * DEG, 0]}>
      <Suspense fallback={<mesh><sphereGeometry args={[R, 48, 48]} /><meshStandardMaterial color="#14524a" /></mesh>}>
        <Earth />
      </Suspense>
      {destinations.map((d) => <Pin key={d.slug} d={d} onSelect={onSelect} active={active === d.slug} />)}
    </group>
  );
}

function Ready() {
  const { gl } = useThree();
  useEffect(() => {
    const id = requestAnimationFrame(() => gl.domElement.closest("[data-globe]")?.setAttribute("data-scene-ready", "true"));
    return () => cancelAnimationFrame(id);
  }, [gl]);
  return null;
}

export default function GlobeScene({ onSelect, active, reducedMotion }: { onSelect: (d: Destination | null) => void; active: string | null; reducedMotion: boolean }) {
  const [dragging, setDragging] = useState(false);
  return (
    <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} onPointerMissed={() => onSelect(null)}>
      <ambientLight intensity={1.05} />
      <directionalLight position={[-5, 3, 5]} intensity={2.8} color="#fff4e0" />
      <directionalLight position={[5, -2, -4]} intensity={0.65} color="#7fd1c7" />
      <Stars radius={60} depth={40} count={2500} factor={3} saturation={0} fade speed={reducedMotion ? 0 : 0.4} />
      <GlobeGroup onSelect={onSelect} active={active} idleRotate={!reducedMotion && !dragging} />
      <mesh scale={1.17}>
        <sphereGeometry args={[R, 64, 64]} />
        <shaderMaterial {...atmosphereShader} blending={THREE.AdditiveBlending} side={THREE.BackSide} transparent depthWrite={false} />
      </mesh>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.45} enableDamping dampingFactor={0.06} minPolarAngle={Math.PI * 0.25} maxPolarAngle={Math.PI * 0.75} onStart={() => setDragging(true)} onEnd={() => setDragging(false)} />
      <Ready />
    </Canvas>
  );
}
