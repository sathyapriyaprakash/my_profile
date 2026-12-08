import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './ProfileFrame.css';

export function ProfileFrame({
  src,
  alt,
  variant = 'hero',
  badgeText,
  className = '',
}) {
  const frameRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(hover: none), (pointer: coarse)');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (event) => {
    if (reducedMotion || isTouch || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={frameRef}
      className={`profile-frame profile-frame--${variant} ${tilt.active ? 'is-active' : ''} ${className}`.trim()}
      style={{
        '--pf-rx': `${tilt.rx.toFixed(2)}deg`,
        '--pf-ry': `${tilt.ry.toFixed(2)}deg`,
        '--pf-gx': `${tilt.gx.toFixed(1)}%`,
        '--pf-gy': `${tilt.gy.toFixed(1)}%`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
    >
      <div className="profile-frame__orbit-ring" aria-hidden="true" />
      <div className="profile-frame__glass-shell">
        <img
          src={src}
          alt={alt}
          className="profile-frame__image"
          loading={variant === 'hero' ? 'eager' : 'lazy'}
        />
        <div className="profile-frame__sheen" aria-hidden="true" />
        <div className="profile-frame__vignette" aria-hidden="true" />
      </div>
      {badgeText && (
        <div className="profile-frame__badge glass-surface">
          <span className="profile-frame__badge-dot" aria-hidden="true" />
          <span>{badgeText}</span>
        </div>
      )}
    </div>
  );
}
