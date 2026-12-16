import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useIsTouchDevice } from '../hooks/useReducedMotion';

/**
 * CustomCursor
 * High-performance 60fps interactive cursor system with:
 * - Glowing inner dot
 * - Smoothly interpolated outer follower ring (lerp via rAF)
 * - Context-aware states: 'default', 'button' (expand), 'view' ("VIEW" badge), 'nav' (compact)
 * - Subtle click ripple effect
 * - Automatically disabled on touch devices and when prefers-reduced-motion is enabled
 */
export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rippleRef = useRef(null);

  const [variant, setVariant] = useState('default'); // 'default' | 'button' | 'view' | 'nav'
  const [isVisible, setIsVisible] = useState(false);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isVisibleRef = useRef(false);
  const variantRef = useRef('default');

  useEffect(() => {
    if (prefersReducedMotion || isTouch) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    let rafId;

    const resolveCursorVariant = (target) => {
      if (!target || !(target instanceof Element)) return 'default';

      const customEl = target.closest('[data-cursor]');
      if (customEl) {
        const mode = customEl.getAttribute('data-cursor');
        if (mode === 'view' || mode === 'nav' || mode === 'button') {
          return mode;
        }
      }

      if (target.closest('button, a, [role="button"], input, textarea, select')) {
        return 'button';
      }

      return 'default';
    };

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
        setIsVisible(true);
      }

      const nextVariant = resolveCursorVariant(e.target);
      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };

    const handleMouseDown = (e) => {
      if (!rippleRef.current) return;
      const ripple = rippleRef.current;
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.classList.remove('cursor-ripple-active');
      // Force reflow to restart CSS keyframe animation cleanly
      void ripple.offsetWidth;
      ripple.classList.add('cursor-ripple-active');
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animate = () => {
      // Inner dot tracks cursor directly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      // Outer ring smoothly interpolates
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.16);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.16);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, isTouch]);

  if (prefersReducedMotion || isTouch) {
    return null;
  }

  return (
    <div
      className={`custom-cursor-layer ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden="true"
    >
      {/* Inner Glowing Dot */}
      <div
        ref={dotRef}
        className={`custom-cursor-dot cursor-variant-${variant}`}
      />

      {/* Outer Interpolated Follower Ring */}
      <div
        ref={ringRef}
        className={`custom-cursor-ring cursor-variant-${variant}`}
      >
        {variant === 'view' && (
          <span className="custom-cursor-label font-mono">VIEW</span>
        )}
      </div>

      {/* Click Ripple */}
      <div ref={rippleRef} className="custom-cursor-ripple" />
    </div>
  );
}
