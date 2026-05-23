'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import styles from './wishlist.module.css';

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const items = useWishlistStore(s => s.items);
  const removeItem = useWishlistStore(s => s.removeItem);
  const clearWishlist = useWishlistStore(s => s.clearWishlist);
  const addToCart = useCartStore(s => s.addItem);
  const addToast = useToastStore(s => s.addToast);

  useEffect(() => { setMounted(true); }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    addToast({ message: `${product.name} added to cart`, type: 'success' });
  };

  const handleRemove = (product) => {
    removeItem(product.id);
    addToast({ message: `${product.name} removed from wishlist`, type: 'wishlist' });
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>
          <Heart size={56} strokeWidth={1} />
        </div>
        <h1>Your Wishlist is Empty</h1>
        <p>Save pieces you love by clicking the heart icon on any product</p>
        <Link href="/shop" className="btn btn--primary btn--lg">
          Explore Collection <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>My Wishlist</h1>
            <p className={styles.count}>{items.length} saved {items.length === 1 ? 'piece' : 'pieces'}</p>
          </div>
          <button className={styles.clearBtn} onClick={clearWishlist}>
            Clear all
          </button>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {items.map((product) => (
            <div key={product.id} className={styles.card}>
              <Link href={`/shop/${product.slug}`} className={styles.imageWrap}>
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className={styles.image}
                />
                {!product.inStock && (
                  <div className={styles.outOfStock}>Out of Stock</div>
                )}
              </Link>
              <div className={styles.info}>
                <Link href={`/shop/${product.slug}`} className={styles.name}>
                  {product.name}
                </Link>
                <p className={styles.desc}>{product.shortDescription}</p>
                <div className={styles.price}>{formatPrice(product.price)}</div>
                <div className={styles.actions}>
                  <button
                    className="btn btn--primary"
                    onClick={() => handleAddToCart(product)}
                    style={{ flex: 1 }}
                  >
                    <ShoppingBag size={16} /> Add to Cart
                  </button>
                  <button
                    className={styles.removeBtn}
                    onClick={() => handleRemove(product)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.continueShopping}>
          <Link href="/shop" className="btn btn--secondary">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
