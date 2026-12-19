'use client';

import { useEffect, useState } from 'react';

export function useResponsiveViewport() {
  const [size, setSize] = useState({ width: 1280, height: 800, isMobile: false });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setSize({ width, height, isMobile: width < 768 });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return size;
}
