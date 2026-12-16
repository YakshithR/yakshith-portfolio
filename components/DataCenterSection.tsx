"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import * as THREE from "three";

function ServerRack({ position, scale = 1, seed = 0 }: {
  position: [number, number, number];
  scale?: number;
  seed?: number;
}) {
  const leds = useRef<Mesh[]>([]);
  const ledCount = 18;

  useFrame(({ clock }) => {
    leds.current.forEach((led, index) => {
      if (!led) return;
      const material = led.material as MeshStandardMaterial;
      material.emissiveIntensity = 0.45 + (Math.sin(clock.elapsedTime * 3.1 + index * 1.7 + seed) + 1) * 0.65;
    });
  });

  return (
    <group position={position} scale={scale}>
      {/* Main rack enclosure */}
      <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 4.1, 1.05]} />
        <meshStandardMaterial color="#101b16" metalness={0.82} roughness={0.32} />
      </mesh>

      {/* Front inset */}
      <mesh position={[0, 2.05, 0.535]}>
        <boxGeometry args={[1.08, 3.98, 0.025]} />
        <meshStandardMaterial color="#050b08" metalness={0.35} roughness={0.6} />
      </mesh>

      {Array.from({ length: 9 }).map((_, row) => (
        <group key={row} position={[0, 0.27 + row * 0.445, 0.56]}>
          <mesh>
            <boxGeometry args={[0.98, 0.37, 0.055]} />
            <meshStandardMaterial color="#26352d" metalness={0.7} roughness={0.4} />
          </mesh>
          {Array.from({ length: 2 }).map((__, ledIndex) => {
            const ledId = row * 2 + ledIndex;
            return (
              <mesh
                key={ledIndex}
                ref={(element) => {
                  if (element) leds.current[ledId] = element;
                }}
                position={[0.37 - ledIndex * 0.11, 0, 0.04]}
              >
                <sphereGeometry args={[0.025, 8, 8]} />
                <meshStandardMaterial
                  color={ledIndex === 0 ? "#42ff9b" : "#3a9fff"}
                  emissive={ledIndex === 0 ? "#42ff9b" : "#168cff"}
                  emissiveIntensity={1}
                />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Vertical green status strips */}
      <mesh position={[-0.57, 2.05, 0.54]}>
        <boxGeometry args={[0.012, 4, 0.018]} />
        <meshBasicMaterial color="#3dff98" />
      </mesh>
    </group>
  );
}

function DataPackets() {
  const packetGroup = useRef<Group>(null);
  const packetPositions = useMemo(
    () => Array.from({ length: 34 }, (_, i) => ({
      x: Math.sin(i * 2.31) * 0.58,
      y: 0.5 + (i % 5) * 0.62,
      offset: i * 0.83,
    })),
    []
  );

  useFrame(({ clock }) => {
    if (!packetGroup.current) return;
    packetGroup.current.children.forEach((packet, i) => {
      const data = packetPositions[i];
      packet.position.set(
        data.x,
        data.y + Math.sin(clock.elapsedTime * 2 + data.offset) * 0.12,
        7 - ((clock.elapsedTime * 4.2 + data.offset * 2) % 37)
      );
    });
  });

  return (
    <group ref={packetGroup}>
      {packetPositions.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#66c7ff" : "#54ffa0"} />
        </mesh>
      ))}
    </group>
  );
}

function NetworkLines() {
  const group = useRef<Group>(null);
  const lines = useMemo(() => {
    const result: THREE.Vector3[][] = [];
    for (let i = 0; i < 12; i++) {
      const x = -2.5 + i * 0.45;
      result.push([
        new THREE.Vector3(x, 0.5 + (i % 4) * 0.8, -2),
        new THREE.Vector3(x * 0.5, 2.3, -10),
        new THREE.Vector3(-x * 0.7, 1.1 + (i % 3) * 0.6, -20),
      ]);
    }
    return result;
  }, []);

  return (
    <group ref={group}>
      {lines.map((points, index) => {
        const curve = new THREE.CatmullRomCurve3(points);
        return (
          <mesh key={index}>
            <tubeGeometry args={[curve, 40, 0.008, 4, false]} />
            <meshBasicMaterial
              color={index % 2 ? "#238dff" : "#39ff91"}
              transparent
              opacity={0.32}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  useFrame(({ camera, clock }) => {
    const element = sectionRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const travel = Math.max(1, rect.height - window.innerHeight);
    const progress = THREE.MathUtils.clamp(-rect.top / travel, 0, 1);

    // Begin outside the aisle, then fly through the server rows.
    const targetZ = THREE.MathUtils.lerp(9, -24, progress);
    const targetX = Math.sin(progress * Math.PI * 1.5) * 0.72;
    const targetY = 2.05 + Math.sin(progress * Math.PI) * 0.55;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, 1 / 60);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, 1 / 60);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.2, 1 / 60);

    const lookAhead = camera.position.z - 8;
    camera.lookAt(
      Math.sin(clock.elapsedTime * 0.12) * 0.12,
      1.9,
      lookAhead
    );
  });

  return null;
}

function Scene({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  return (
    <>
      <CameraRig sectionRef={sectionRef} />
      <fog attach="fog" args={["#030806", 12, 42]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#b7ffd5", "#07100b", 0.65]} />
      <pointLight position={[0, 5, -9]} color="#43ff9b" intensity={32} distance={28} />
      <pointLight position={[-5, 3, -18]} color="#167dff" intensity={13} distance={20} />
      <pointLight position={[5, 3, -18]} color="#25e98a" intensity={13} distance={20} />

      {/* Server rows on either side of the central aisle */}
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i}>
          <ServerRack position={[-2.25, 0, -i * 4.4]} seed={i} />
          <ServerRack position={[2.25, 0, -i * 4.4]} seed={i + 20} />
        </group>
      ))}

      {/* Floor and ceiling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -14]} receiveShadow>
        <planeGeometry args={[12, 65]} />
        <meshStandardMaterial color="#07100c" metalness={0.82} roughness={0.24} />
      </mesh>
      <mesh position={[0, 5.2, -14]}>
        <boxGeometry args={[9, 0.12, 65]} />
        <meshStandardMaterial color="#101b16" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Aisle floor guide lights */}
      {Array.from({ length: 42 }).map((_, i) => (
        <group key={i} position={[0, 0.005, 5 - i * 1.45]}>
          {[-0.85, 0.85].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <boxGeometry args={[0.025, 0.012, 0.65]} />
              <meshBasicMaterial color="#39ff91" />
            </mesh>
          ))}
        </group>
      ))}

      <NetworkLines />
      <DataPackets />
      <Stars radius={55} depth={45} count={650} factor={2} saturation={0.2} fade speed={0.35} />
    </>
  );
}

export default function DataCenterSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section className="datacenter-section" id="datacenter" ref={sectionRef}>
      <div className="datacenter-sticky">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 2.05, 9], fov: 65, near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#030806"]} />
          <Scene sectionRef={sectionRef} />
        </Canvas>

        <div className="datacenter-overlay">
          <p className="command">01 / infrastructure</p>
          <h2>Inside the <em>machine.</em></h2>
          <p>Every reliable application starts with infrastructure built to perform.</p>
          <span className="scene-hint">SCROLL TO MOVE THROUGH THE DATA CENTRE ↓</span>
        </div>

        <div className="datacenter-label">
          <span className="live-dot" /> SYSTEMS ONLINE
        </div>
      </div>
    </section>
  );
}
