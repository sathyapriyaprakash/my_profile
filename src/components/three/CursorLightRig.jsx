import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CursorLightRig({ pointerRef, reducedMotion }) {
  const cyanLightRef = useRef(null);
  const purpleLightRef = useRef(null);
  const targetVec = useRef(new THREE.Vector3());

  useFrame((state) => {
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;

    if (cyanLightRef.current) {
      cyanLightRef.current.position.x = THREE.MathUtils.lerp(
        cyanLightRef.current.position.x,
        px * 5.2 + 1.5,
        0.08
      );
      cyanLightRef.current.position.y = THREE.MathUtils.lerp(
        cyanLightRef.current.position.y,
        py * 4.2 + 1.0,
        0.08
      );
    }

    if (purpleLightRef.current) {
      purpleLightRef.current.position.x = THREE.MathUtils.lerp(
        purpleLightRef.current.position.x,
        -px * 4.5 - 2.2,
        0.06
      );
      purpleLightRef.current.position.y = THREE.MathUtils.lerp(
        purpleLightRef.current.position.y,
        -py * 3.5 - 1.2,
        0.06
      );
    }

    if (!reducedMotion) {
      targetVec.current.set(px * 0.48, py * 0.32, 6.2);
      state.camera.position.lerp(targetVec.current, 0.05);
      state.camera.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#cbd5ff" />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight
        ref={cyanLightRef}
        position={[2.5, 1.5, 4.2]}
        intensity={26}
        distance={14}
        decay={2}
        color="#22d3ee"
      />
      <pointLight
        ref={purpleLightRef}
        position={[-2.8, -1.6, 3.6]}
        intensity={24}
        distance={14}
        decay={2}
        color="#8b5cf6"
      />
      <pointLight position={[0, 4, -3]} intensity={14} distance={14} color="#3b82f6" />
    </>
  );
}
