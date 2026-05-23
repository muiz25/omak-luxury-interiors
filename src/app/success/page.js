'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Download } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import styles from './success.module.css';

export default function SuccessPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const data = sessionStorage.getItem('omak-last-order');
    if (data) {
      setOrder(JSON.parse(data));
    }
  }, []);

  const handleDownload = () => {
    if (!order) return;
    const blob = new Blob([JSON.stringify(order, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `order-${order.orderId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <CheckCircle size={64} strokeWidth={1.5} className={styles.icon} />
        </div>
        <h1 className={styles.title}>Order Confirmed!</h1>
        <p className={styles.subtitle}>
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {order && (
          <div className={styles.orderInfo}>
            <div className={styles.orderId}>
              <span>Order ID</span>
              <strong>{order.orderId}</strong>
            </div>
            <div className={styles.orderItems}>
              {order.items.map((item) => (
                <div key={item.productId} className={styles.orderItem}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.total)}</span>
                </div>
              ))}
            </div>
            <div className={styles.orderTotal}>
              <span>Grand Total</span>
              <strong>{formatPrice(order.grandTotal)}</strong>
            </div>
          </div>
        )}

        <div className={styles.actions}>
          <Link href="/shop" className="btn btn--primary btn--lg">
            Continue Shopping
            <ArrowRight size={18} />
          </Link>
          {order && (
            <button onClick={handleDownload} className="btn btn--secondary">
              <Download size={16} />
              Download Receipt
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
