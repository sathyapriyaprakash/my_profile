import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './MagneticButton.css';

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  strength = 0.28,
  target,
  rel,
  download,
  type = 'button',
  ...rest
}) {
  const buttonRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useMediaQuery('(hover: none), (pointer: coarse)');
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    if (reducedMotion || isTouch || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: dx * strength,
      y: dy * strength,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
  };

  const classes = `magnetic-btn magnetic-btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        ref={buttonRef}
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={classes}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        {...rest}
      >
        <span className="magnetic-btn__glow" aria-hidden="true" />
        <span className="magnetic-btn__content">{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      className={classes}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...rest}
    >
      <span className="magnetic-btn__glow" aria-hidden="true" />
      <span className="magnetic-btn__content">{children}</span>
    </button>
  );
}
