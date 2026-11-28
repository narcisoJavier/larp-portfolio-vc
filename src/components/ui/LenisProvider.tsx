"use client";
import { ReactNode, useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';

// Component that exposes Lenis instance to window for navigation
function LenisExposer() {
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      (window as unknown as { lenis: typeof lenis }).lenis = lenis;

      // Auto-resize on DOM changes without aborting in-flight programmatic scrollTo animations
      const ro = new ResizeObserver(() => {
        if (lenis.isScrolling || Math.abs(lenis.targetScroll - lenis.actualScroll) > 2) {
          lenis.dimensions.resize();
        } else {
          lenis.resize();
        }
      });
      ro.observe(document.body);

      return () => {
        ro.disconnect();
        delete (window as unknown as { lenis?: typeof lenis }).lenis;
      };
    }
  }, [lenis]);

  return null;
}

interface LenisProviderProps {
  children: ReactNode;
}

export default function LenisProvider({ children }: LenisProviderProps) {
  const reduceMotion = useStableReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        syncTouch: false,
        duration: 1.2,
      }}
      autoRaf={true}
    >
      <LenisExposer />
      {children}
    </ReactLenis>
  );
}
