import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './TiltCard.css';

export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  glowColor = 'rgba(34, 211, 238, 0.16)',
  ...rest
}) {
  const cardRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(hover: none), (pointer: coarse)');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (event) => {
    if (reducedMotion || isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = -(py - 0.5) * maxTilt * 2;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  };

  const style = {
    '--tilt-rx': `${tilt.rx.toFixed(2)}deg`,
    '--tilt-ry': `${tilt.ry.toFixed(2)}deg`,
    '--tilt-gx': `${tilt.gx.toFixed(1)}%`,
    '--tilt-gy': `${tilt.gy.toFixed(1)}%`,
    '--tilt-glow': glowColor,
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card glass-surface ${tilt.hovered ? 'is-hovered' : ''} ${className}`.trim()}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className="tilt-card__spotlight" aria-hidden="true" />
      <div className="tilt-card__inner">{children}</div>
    </div>
  );
}
