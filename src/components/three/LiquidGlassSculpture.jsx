import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function LiquidGlassSculpture({ pointerRef, reducedMotion, isCompact }) {
  const rootGroupRef = useRef(null);
  const outerKnotRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const satGroupRef = useRef(null);

  useFrame((state, delta) => {
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;
    const scrollProgress =
      typeof window !== 'undefined'
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
        : 0;

    if (rootGroupRef.current) {
      const targetRotY = px * 0.55 + scrollProgress * 0.65;
      const targetRotX = -py * 0.42 + scrollProgress * 0.25;
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        0.07
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        0.07
      );
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        -scrollProgress * 0.55,
        0.08
      );
    }

    if (reducedMotion) return;

    const t = state.clock.elapsedTime;
    if (outerKnotRef.current) {
      outerKnotRef.current.rotation.z += delta * 0.18;
      outerKnotRef.current.rotation.x = Math.sin(t * 0.45) * 0.18;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z -= delta * 0.28;
      ringARef.current.rotation.y = Math.cos(t * 0.35) * 0.3 + px * 0.25;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x += delta * 0.22;
      ringBRef.current.rotation.y -= delta * 0.16;
    }
    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = t * 0.22 + px * 0.4;
      satGroupRef.current.rotation.x = py * 0.3;
    }
  });

  const scale = isCompact ? 0.78 : 1.02;
  const positionX = isCompact ? 0 : 1.45;

  return (
    <group ref={rootGroupRef} position={[positionX, 0.05, 0]} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.7}
        rotationIntensity={reducedMotion ? 0 : 0.28}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Outer Refractive Liquid Glass Sculpture */}
        <mesh ref={outerKnotRef}>
          <torusKnotGeometry args={[1.15, 0.34, 148, 28, 2, 3]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            resolution={256}
            transmission={0.96}
            roughness={0.08}
            thickness={1.4}
            ior={1.45}
            chromaticAberration={0.14}
            anisotropy={0.25}
            distortion={0.28}
            distortionScale={0.45}
            temporalDistortion={0.15}
            iridescence={0.85}
            iridescenceIOR={1.35}
            color="#d8e4ff"
            attenuationColor="#7c3aed"
            attenuationDistance={2.2}
          />
        </mesh>

        {/* Inner Molten Metallic / Liquid Core */}
        <mesh scale={0.56}>
          <icosahedronGeometry args={[1, 6]} />
          <MeshDistortMaterial
            color="#38bdf8"
            emissive="#4c1d95"
            emissiveIntensity={0.65}
            metalness={0.88}
            roughness={0.14}
            distort={reducedMotion ? 0 : 0.38}
            speed={reducedMotion ? 0 : 2.1}
          />
        </mesh>

        {/* Precision Chrome & Cyan Orbital Rings */}
        <mesh ref={ringARef} rotation={[1.1, 0.4, 0]}>
          <torusGeometry args={[1.95, 0.022, 20, 120]} />
          <meshStandardMaterial
            color="#a5f3fc"
            emissive="#22d3ee"
            emissiveIntensity={0.75}
            metalness={0.95}
            roughness={0.12}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-0.85, 0.6, 0.4]}>
          <torusGeometry args={[2.28, 0.016, 16, 120]} />
          <meshStandardMaterial
            color="#ddd6fe"
            emissive="#8b5cf6"
            emissiveIntensity={0.65}
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>

        {/* Orbiting Glass & Chrome Satellites */}
        <group ref={satGroupRef}>
          <mesh position={[2.05, 0.65, 0.4]}>
            <sphereGeometry args={[0.16, 28, 28]} />
            <meshPhysicalMaterial
              color="#67e8f9"
              metalness={0.15}
              roughness={0.05}
              transmission={0.85}
              thickness={0.7}
              ior={1.5}
            />
          </mesh>
          <mesh position={[-1.95, -0.7, 0.6]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshStandardMaterial
              color="#c4b5fd"
              emissive="#8b5cf6"
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[0.45, -1.9, -0.45]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color="#60a5fa"
              emissive="#3b82f6"
              emissiveIntensity={0.85}
              metalness={0.88}
              roughness={0.12}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
