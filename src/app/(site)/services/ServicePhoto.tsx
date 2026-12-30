'use client';

import { useEffect, useRef, useState } from 'react';

import styles from './ServicePhoto.module.css';

type TServicePhotoProps = {
  src: string;
  alt: string;
  plan?: boolean;
};

export const ServicePhoto = ({ src, alt, plan }: TServicePhotoProps) => {
  const frame = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = frame.current;

    if (!node) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      const id = requestAnimationFrame(() => setReady(true));

      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: '640px 0px' });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const image = <img src={src} alt={alt} data-plan={plan} decoding="async" fetchPriority="low" />;

  return (
    <div className={styles.frame} ref={frame}>
      {ready ? image : <noscript>{image}</noscript>}
    </div>
  );
};
