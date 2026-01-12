import { useEffect, RefObject } from 'react';
import { useInView } from 'framer-motion';

export function useScrollAnimation(ref: RefObject<HTMLElement>, callback?: () => void) {
  const isInView = useInView(ref, { 
    once: true, 
    margin: '-100px',
    amount: 0.3 
  });

  useEffect(() => {
    if (isInView && callback) {
      callback();
    }
  }, [isInView, callback]);

  return isInView;
}
