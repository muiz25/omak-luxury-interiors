'use client';

import { useEffect, useRef } from 'react';
import styles from './template.module.css';

// template.js re-mounts on every route change (unlike layout.js)
// This makes it perfect for page transition animations
export default function Template({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div ref={ref} className={styles.page}>
      {children}
    </div>
  );
}
