'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useToastStore } from '@/store/useToastStore';
import styles from './WishlistButton.module.css';

export default function WishlistButton({ product, className = '' }) {
  const [mounted, setMounted] = useState(false);
  const toggleItem = useWishlistStore(s => s.toggleItem);
  const hasItem = useWishlistStore(s => s.hasItem);
  const addToast = useToastStore(s => s.addToast);

  useEffect(() => { setMounted(true); }, []);

  const saved = mounted && hasItem(product.id);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const result = toggleItem(product);
    addToast({
      message: result === 'added'
        ? `${product.name} saved to wishlist`
        : `${product.name} removed from wishlist`,
      type: 'wishlist',
      duration: 2500,
    });
  };

  return (
    <button
      className={`${styles.btn} ${saved ? styles.saved : ''} ${className}`}
      onClick={handleToggle}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <Heart
        size={18}
        strokeWidth={2}
        fill={saved ? 'currentColor' : 'none'}
        className={styles.icon}
      />
    </button>
  );
}
