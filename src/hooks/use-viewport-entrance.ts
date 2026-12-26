import { useCallback, useState } from 'react';

type Entrance = 'static' | 'pending' | 'entered';

export function useViewportEntrance<T extends HTMLElement>() {
  // Server-rendered content stays readable until a capable browser attaches the ref.
  const [entrance, setEntrance] = useState<Entrance>('static');

  const ref = useCallback((element: T | null) => {
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    if (reducedMotion?.matches || element.matches(':focus-within')) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        setEntrance('entered');
      }
    });

    function skipMotion() {
      observer.disconnect();
      setEntrance('static');
    }

    // Prepare the initial frame before paint, including for elements already in view.
    setEntrance('pending');
    observer.observe(element);
    element.addEventListener('focusin', skipMotion);
    reducedMotion?.addEventListener('change', skipMotion);

    return () => {
      observer.disconnect();
      element.removeEventListener('focusin', skipMotion);
      reducedMotion?.removeEventListener('change', skipMotion);
    };
  }, []);

  return { ref, entrance };
}
