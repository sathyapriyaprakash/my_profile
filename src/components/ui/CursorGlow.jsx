import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CursorGlow() {
  const reducedMotion = useReducedMotion();
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handleOver = (event) => {
      const interactive = event.target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="pointer"]'
      );
      setIsPointerHover(Boolean(interactive));
    };

    document.addEventListener('pointerover', handleOver, { passive: true });
    return () => document.removeEventListener('pointerover', handleOver);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div className="cursor-glow-orb" aria-hidden="true" />
      <div
        className={`cursor-dot-ring ${isPointerHover ? 'is-pointer' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
