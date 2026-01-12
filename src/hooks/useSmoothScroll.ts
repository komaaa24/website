import { useEffect } from 'react';

declare global {
  interface Window {
    Lenis?: any;
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    let lenis: any;

    const initLenis = async () => {
      const Lenis = (await import('@studio-freight/lenis')).default;
      
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      window.Lenis = lenis;
    };

    initLenis();

    return () => {
      lenis?.destroy();
    };
  }, []);
}
