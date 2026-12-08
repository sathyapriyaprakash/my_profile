import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { CursorLightRig } from './CursorLightRig';
import { LiquidGlassSculpture } from './LiquidGlassSculpture';
import { AmbientParticles } from './AmbientParticles';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

export function HeroCanvas({ pointerRef }) {
  const isCompact = useMediaQuery('(max-width: 960px)');
  const reducedMotion = useReducedMotion();

  return (
    <WebGLErrorBoundary
      fallback={
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 65% 40%, rgba(139,92,246,0.22), rgba(34,211,238,0.12) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />
      }
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <CursorLightRig pointerRef={pointerRef} reducedMotion={reducedMotion} />

          {/* Procedural Studio HDR Environment (zero external network fetches) */}
          <Environment resolution={256} frames={1}>
            <group rotation={[-Math.PI / 4, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={3.4}
                color="#22d3ee"
                position={[4, 2, 3]}
                scale={[6, 2, 1]}
              />
              <Lightformer
                form="rect"
                intensity={3.0}
                color="#8b5cf6"
                position={[-4, -1, 2]}
                scale={[6, 3, 1]}
              />
              <Lightformer
                form="ring"
                intensity={2.2}
                color="#ffffff"
                position={[0, 4, 0]}
                scale={5}
              />
              <Lightformer
                form="rect"
                intensity={2.0}
                color="#3b82f6"
                position={[0, -4, -3]}
                scale={[8, 2, 1]}
              />
            </group>
          </Environment>

          <LiquidGlassSculpture
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            isCompact={isCompact}
          />

          <AmbientParticles
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            count={isCompact ? 80 : 140}
          />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
