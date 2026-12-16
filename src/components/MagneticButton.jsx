import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion, useIsTouchDevice } from '../hooks/useReducedMotion';

/**
 * MagneticButton
 * Adds a subtle, natural magnetic pull toward the cursor on desktop hover
 * using Framer Motion values (no React re-renders on mousemove).
 */
export default function MagneticButton({
  children,
  as = 'button',
  strength = 0.28,
  className = '',
  style = {},
  dataCursor = 'button',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 260, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const isDisabledMagnetic = prefersReducedMotion || isTouch;

  const handleMouseMove = (e) => {
    if (isDisabledMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    // Clamp max displacement so movement stays subtle and natural
    x.set(Math.max(-12, Math.min(12, deltaX)));
    y.set(Math.max(-10, Math.min(10, deltaY)));
  };

  const handleMouseLeave = () => {
    if (isDisabledMagnetic) return;
    x.set(0);
    y.set(0);
  };

  const MotionComponent = motion[as] || motion.button;

  return (
    <MotionComponent
      ref={ref}
      className={`magnetic-target ${className}`}
      data-cursor={dataCursor}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        isDisabledMagnetic
          ? style
          : { ...style, x: springX, y: springY }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
