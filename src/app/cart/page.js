'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import styles from './cart.module.css';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTax = useCartStore((state) => state.getTax);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotal = useCartStore((state) => state.getTotal);

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <ShoppingBag size={64} strokeWidth={1} className={styles.emptyIcon} />
        <h1>Your Cart is Empty</h1>
        <p>Discover our curated collection of luxury furniture</p>
        <Link href="/shop" className="btn btn--primary btn--lg">
          Browse Collection
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Shopping Cart</h1>
        <p className={styles.itemCount}>{items.length} {items.length === 1 ? 'item' : 'items'}</p>

        <div className={styles.layout}>
          {/* Cart Items */}
          <div className={styles.items}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <Image src={item.image} alt={item.name} fill sizes="120px" style={{ objectFit: 'cover', borderRadius: '8px' }} />
                </div>
                <div className={styles.itemInfo}>
                  <Link href={`/shop/${item.slug}`} className={styles.itemName}>{item.name}</Link>
                  <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
                </div>
                <div className={styles.itemQuantity}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease"><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase"><Plus size={14} /></button>
                </div>
                <div className={styles.itemTotal}>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
                <button className={styles.removeBtn} onClick={() => removeItem(item.id)} aria-label="Remove item">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className={styles.summary}>
            <h3 className={styles.summaryTitle}>Order Summary</h3>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(getSubtotal())}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{getShipping() === 0 ? 'Free' : formatPrice(getShipping())}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>VAT (7.5%)</span>
              <span>{formatPrice(getTax())}</span>
            </div>
            <div className={styles.summaryDivider}></div>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total</span>
              <span>{formatPrice(getTotal())}</span>
            </div>
            {getShipping() === 0 && (
              <p className={styles.freeShipping}>✓ You qualify for free delivery</p>
            )}
            <Link href="/checkout" className="btn btn--primary btn--full btn--lg">
              Proceed to Checkout
            </Link>
            <Link href="/shop" className="btn btn--ghost btn--full" style={{ marginTop: 'var(--space-sm)', justifyContent: 'center' }}>
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
