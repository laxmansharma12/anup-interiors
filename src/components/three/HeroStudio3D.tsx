"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import HorizontalScrollStrip from "../HorizontalScrollStrip";

export type FinishPalette = "navy-brass" | "warm-oak" | "ivory-minimal";

const PALETTES: Record<
  FinishPalette,
  {
    label: string;
    wall: string;
    floor: string;
    cabinet: string;
    accent: string;
    sofa: string;
  }
> = {
  "navy-brass": {
    label: "Navy & Brass",
    wall: "#EFECE4",
    floor: "#8A6542",
    cabinet: "#132035",
    accent: "#B88C3E",
    sofa: "#D8D1C5",
  },
  "warm-oak": {
    label: "Warm Walnut",
    wall: "#F5F0E6",
    floor: "#6C4C31",
    cabinet: "#8C5D38",
    accent: "#C69F59",
    sofa: "#253447",
  },
  "ivory-minimal": {
    label: "Ivory Atelier",
    wall: "#FAF8F3",
    floor: "#B89D7A",
    cabinet: "#E3DDD2",
    accent: "#9E7835",
    sofa: "#1B2A42",
  },
};

function DustMotes() {
  const count = 42;
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.sin(i * 12.9898) * 0.5) * 3.2;
      arr[i * 3 + 1] = 0.2 + ((i * 0.17) % 2.1);
      arr[i * 3 + 2] = (Math.cos(i * 78.233) * 0.5) * 3.2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color="#C49D52"
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

function ArchitecturalRoom({ paletteKey }: { paletteKey: FinishPalette }) {
  const groupRef = useRef<THREE.Group>(null);
  const p = PALETTES[paletteKey];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.035 - 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Floor plinth */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.12, 3.0]} />
        <meshStandardMaterial color={p.floor} roughness={0.65} metalness={0.08} />
      </mesh>

      {/* Gold trim inlay around plinth */}
      <mesh position={[0, 0.005, 1.48]}>
        <boxGeometry args={[3.4, 0.015, 0.04]} />
        <meshStandardMaterial color={p.accent} metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Back & Left Architectural Walls */}
      <mesh position={[0, 1.05, -1.42]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 2.1, 0.14]} />
        <meshStandardMaterial color={p.wall} roughness={0.85} />
      </mesh>
      <mesh position={[-1.63, 1.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.14, 2.1, 3.0]} />
        <meshStandardMaterial color={p.wall} roughness={0.85} />
      </mesh>

      {/* Logo-inspired Architectural Roof Chevron + 4-Pane Window Frame on Back Wall */}
      <group position={[0.45, 1.45, -1.32]}>
        {/* Left & Right roof rafters */}
        <mesh position={[-0.32, 0.24, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
          <boxGeometry args={[0.85, 0.06, 0.06]} />
          <meshStandardMaterial color="#132035" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0.32, 0.24, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
          <boxGeometry args={[0.85, 0.06, 0.06]} />
          <meshStandardMaterial color="#132035" roughness={0.4} metalness={0.2} />
        </mesh>
        {/* 4-pane window frame in brushed gold */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.48, 0.035, 0.04]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <boxGeometry args={[0.48, 0.035, 0.04]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[-0.22, 0.015, 0]}>
          <boxGeometry args={[0.035, 0.36, 0.04]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0.22, 0.015, 0]}>
          <boxGeometry args={[0.035, 0.36, 0.04]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[0.46, 0.024, 0.035]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[0.024, 0.34, 0.035]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.25} />
        </mesh>
      </group>

      {/* Fluted Wood/Gold Wall Slats on Left Back */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[-1.25 + i * 0.14, 1.05, -1.32]}
          castShadow
        >
          <boxGeometry args={[0.045, 1.9, 0.05]} />
          <meshStandardMaterial color={p.accent} roughness={0.45} metalness={0.35} />
        </mesh>
      ))}

      {/* Modular Credenza / TV Console */}
      <group position={[-0.2, 0.25, -1.08]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.42, 0.48]} />
          <meshStandardMaterial color={p.cabinet} roughness={0.4} metalness={0.15} />
        </mesh>
        {/* Brass handles */}
        {[-0.65, 0, 0.65].map((x, idx) => (
          <mesh key={idx} position={[x, 0.06, 0.25]}>
            <boxGeometry args={[0.22, 0.022, 0.025]} />
            <meshStandardMaterial color={p.accent} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Bespoke Lounge Sofa on Left */}
      <group position={[-1.08, 0.24, 0.35]} rotation={[0, Math.PI / 2, 0]}>
        {/* Base */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.32, 0.72]} />
          <meshStandardMaterial color={p.sofa} roughness={0.85} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.26, -0.27]} castShadow>
          <boxGeometry args={[1.45, 0.44, 0.18]} />
          <meshStandardMaterial color={p.sofa} roughness={0.85} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.65, 0.14, 0]} castShadow>
          <boxGeometry args={[0.15, 0.36, 0.72]} />
          <meshStandardMaterial color={p.sofa} roughness={0.85} />
        </mesh>
        <mesh position={[0.65, 0.14, 0]} castShadow>
          <boxGeometry args={[0.15, 0.36, 0.72]} />
          <meshStandardMaterial color={p.sofa} roughness={0.85} />
        </mesh>
      </group>

      {/* Sculptural Coffee Table */}
      <group position={[0.2, 0.16, 0.42]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.52, 0.52, 0.05, 36]} />
          <meshStandardMaterial color="#F7F5F0" roughness={0.2} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.24, 0.26, 28]} />
          <meshStandardMaterial color={p.accent} metalness={0.75} roughness={0.28} />
        </mesh>
      </group>

      {/* Floating Pendant Lamp */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.08}>
        <group position={[0.25, 1.85, 0.2]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.7, 12]} />
            <meshStandardMaterial color="#132035" />
          </mesh>
          <mesh castShadow>
            <coneGeometry args={[0.24, 0.18, 32, 1, true]} />
            <meshStandardMaterial
              color={p.accent}
              metalness={0.8}
              roughness={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial
              color="#FFF4D6"
              emissive="#FFCF70"
              emissiveIntensity={2.2}
            />
          </mesh>
          <pointLight position={[0, -0.1, 0]} intensity={1.8} distance={4.5} color="#FFDFA0" />
        </group>
      </Float>

      <DustMotes />
    </group>
  );
}

export default function HeroStudio3D() {
  const [palette, setPalette] = useState<FinishPalette>("navy-brass");

  return (
    <div className="relative h-[310px] w-full overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-[#EFECE4] via-[#F6F3EC] to-[#E7DFCF] shadow-2xl sm:h-[420px] lg:h-[490px]">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [3.6, 2.35, 3.8], fov: 38 }}
        style={{ touchAction: "pan-y" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.35}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-4, 3, -2]} intensity={0.45} color="#D8C39C" />

        <ArchitecturalRoom paletteKey={palette} />

        <ContactShadows
          position={[0, -0.14, 0]}
          opacity={0.35}
          scale={7}
          blur={2.2}
          far={3}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.75}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.15}
        />
      </Canvas>

      {/* Interactive Finish Switcher Overlay */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-center gap-2 sm:inset-x-4 sm:bottom-4 sm:justify-between">
        <HorizontalScrollStrip
          className="pointer-events-auto max-w-full rounded-2xl border border-navy/10 bg-white/90 px-2 py-1.5 backdrop-blur-md shadow-sm sm:rounded-full sm:px-2.5"
          listClassName="gap-1 sm:gap-1.5"
          fadeFromClass="from-white/90"
          ariaLabel="3D studio finish palettes"
        >
          {(Object.keys(PALETTES) as FinishPalette[]).map((key) => {
            const active = palette === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPalette(key)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition sm:px-3 sm:text-xs ${
                  active
                    ? "bg-navy text-ivory shadow-sm"
                    : "text-navy/75 hover:bg-navy/5"
                }`}
              >
                {PALETTES[key].label}
              </button>
            );
          })}
        </HorizontalScrollStrip>
        <span className="hidden rounded-full bg-navy/85 px-3 py-1.5 text-[11px] font-medium tracking-wide text-ivory backdrop-blur-md sm:inline-block">
          Drag to orbit 3D studio
        </span>
      </div>
    </div>
  );
}
