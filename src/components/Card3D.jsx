import React, { useRef, useEffect } from 'react';
import { useReducedMotion, useIsTouchDevice } from '../hooks/useReducedMotion';

/**
 * Card3D
 * Lightweight, GPU-accelerated 3D surface wrapper.
 * - Subtle perspective tilt (±3.5deg) on desktop mousemove via rAF (zero re-renders)
 * - Soft cursor-following surface sheen via CSS variables
 * - Smooth reset on mouseleave
 * - Automatically disabled on touch devices and when prefers-reduced-motion is active
 */
export default function Card3D({
  as: Component = 'div',
  children,
  className = '',
  style = {},
  maxTilt = 3.5,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const cardRef = useRef(null);
  const rafRef = useRef(null);

  const isDisabled = prefersReducedMotion || isTouch;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (isDisabled || !cardRef.current) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const centerX = rect.width / 2 || 1;
      const centerY = rect.height / 2 || 1;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      cardRef.current.style.setProperty('--sheen-x', `${x}px`);
      cardRef.current.style.setProperty('--sheen-y', `${y}px`);
      cardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <Component
      ref={cardRef}
      className={`card-3d-surface ${className}`}
      style={style}
      onMouseMove={isDisabled ? undefined : handleMouseMove}
      onMouseLeave={isDisabled ? undefined : handleMouseLeave}
      {...props}
    >
      {!isDisabled && <div className="card-3d-sheen" aria-hidden="true" />}
      {children}
    </Component>
  );
}
