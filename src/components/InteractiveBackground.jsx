import React, { useEffect, useRef } from 'react';
import { useReducedMotion, useIsTouchDevice } from '../hooks/useReducedMotion';

/**
 * InteractiveBackground
 * Calm architectural dot-grid background with a subtle, low-contrast
 * cursor spotlight on desktop. Zero visual clutter or heavy blurs.
 */
export default function InteractiveBackground() {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || isTouch) return;

    let rafId;
    const mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 3,
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 3
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const update = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty('--cursor-x', `${mouse.x}px`);
        wrapperRef.current.style.setProperty('--cursor-y', `${mouse.y}px`);
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, isTouch]);

  return (
    <div ref={wrapperRef} className="bg-ambient-wrapper" aria-hidden="true">
      {!prefersReducedMotion && !isTouch && (
        <div className="cursor-spotlight-bg" />
      )}
      <div className="cyber-grid-overlay" />
    </div>
  );
}
