import { useState, useEffect } from 'react';

/**
 * Custom hook that tracks the user's `prefers-reduced-motion` OS/browser setting.
 * Updates dynamically if the setting changes while the app is open.
 */
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Detects coarse pointer / touch-only devices so intensive hover/cursor effects
 * can be gracefully disabled on mobile & tablets.
 */
export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches
    );
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const updateTouch = () => {
      setIsTouch(
        pointerQuery.matches ||
          window.matchMedia('(hover: none)').matches
      );
    };

    if (pointerQuery.addEventListener) {
      pointerQuery.addEventListener('change', updateTouch);
    } else {
      pointerQuery.addListener(updateTouch);
    }

    return () => {
      if (pointerQuery.removeEventListener) {
        pointerQuery.removeEventListener('change', updateTouch);
      } else {
        pointerQuery.removeListener(updateTouch);
      }
    };
  }, []);

  return isTouch;
}

export default useReducedMotion;
