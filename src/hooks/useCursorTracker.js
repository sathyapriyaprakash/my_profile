import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

/**
 * Shared mutable cursor state updated at 60fps without causing React re-renders.
 * 3D scenes and interactive frames read pointerRef.current inside useFrame / rAF.
 * Also syncs CSS custom properties (--cursor-x, --cursor-y, --cursor-nx, --cursor-ny)
 * on document.documentElement for smooth CSS background lighting & glow tracking.
 */
export function useCursorTracker() {
  const reducedMotion = useReducedMotion();
  const isTouchDevice = useMediaQuery('(hover: none), (pointer: coarse)');

  const pointerRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    clientX: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 640,
    clientY: typeof window !== 'undefined' ? window.innerHeight * 0.42 : 360,
    active: false,
    isTouch: false,
  });

  useEffect(() => {
    pointerRef.current.isTouch = isTouchDevice;
  }, [isTouchDevice]);

  useEffect(() => {
    const root = document.documentElement;
    const state = pointerRef.current;

    if (reducedMotion) {
      root.style.setProperty('--cursor-x', '50vw');
      root.style.setProperty('--cursor-y', '38vh');
      root.style.setProperty('--cursor-nx', '0');
      root.style.setProperty('--cursor-ny', '0');
      return undefined;
    }

    let targetClientX = window.innerWidth * 0.5;
    let targetClientY = window.innerHeight * 0.42;
    let currentClientX = targetClientX;
    let currentClientY = targetClientY;

    const handlePointerMove = (e) => {
      targetClientX = e.clientX;
      targetClientY = e.clientY;
      state.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      state.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
      state.active = true;
    };

    const handleTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const touch = e.touches[0];
      targetClientX = touch.clientX;
      targetClientY = touch.clientY;
      state.targetX = (touch.clientX / window.innerWidth) * 2 - 1;
      state.targetY = -((touch.clientY / window.innerHeight) * 2 - 1);
      state.active = true;
    };

    const handlePointerLeave = () => {
      state.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      // Gentle autonomous drift on touch devices or before pointer moves
      if (!state.active || isTouchDevice) {
        const t = (now - startTime) * 0.00055;
        if (isTouchDevice && !state.active) {
          state.targetX = Math.sin(t) * 0.35;
          state.targetY = Math.cos(t * 0.8) * 0.25;
          targetClientX = window.innerWidth * (0.5 + state.targetX * 0.25);
          targetClientY = window.innerHeight * (0.42 - state.targetY * 0.2);
        }
      }

      const ease = 0.085;
      state.x += (state.targetX - state.x) * ease;
      state.y += (state.targetY - state.y) * ease;
      currentClientX += (targetClientX - currentClientX) * 0.14;
      currentClientY += (targetClientY - currentClientY) * 0.14;

      state.clientX = currentClientX;
      state.clientY = currentClientY;

      root.style.setProperty('--cursor-x', `${currentClientX.toFixed(1)}px`);
      root.style.setProperty('--cursor-y', `${currentClientY.toFixed(1)}px`);
      root.style.setProperty('--cursor-nx', state.x.toFixed(4));
      root.style.setProperty('--cursor-ny', state.y.toFixed(4));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [reducedMotion, isTouchDevice]);

  return pointerRef;
}
