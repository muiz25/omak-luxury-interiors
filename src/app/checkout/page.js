'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, CreditCard, Truck } from 'lucide-react';
import { formatPrice, generateOrderId } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import styles from './checkout.module.css';

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTax = useCartStore((state) => state.getTax);
  const getShipping = useCartStore((state) => state.getShipping);
  const getTotal = useCartStore((state) => state.getTotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '',
    cardNumber: '', cardExpiry: '', cardCvc: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    const orderId = generateOrderId();
    const orderPayload = {
      orderId,
      items: items.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        total: item.price * item.quantity,
      })),
      subtotal: getSubtotal(),
      shipping: getShipping(),
      tax: getTax(),
      grandTotal: getTotal(),
      customer: {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        phone: form.phone,
        address: `${form.address}, ${form.city}, ${form.state} ${form.zip}`,
      },
      status: 'simulated_payment_success',
      timestamp: new Date().toISOString(),
    };

    // Log the payload for demo
    console.log('Order Payload:', JSON.stringify(orderPayload, null, 2));
    
    // Save to sessionStorage for success page
    sessionStorage.setItem('omak-last-order', JSON.stringify(orderPayload));
    
    clearCart();
    router.push('/success');
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Checkout</h1>
        <div className={styles.secure}>
          <Lock size={14} /> Secure Checkout
        </div>

        <form onSubmit={handleSubmit} className={styles.layout}>
          {/* Form */}
          <div className={styles.formSection}>
            {/* Shipping */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <Truck size={18} /> Shipping Information
              </h3>
              <div className={styles.row}>
                <div className="input-group">
                  <label htmlFor="firstName">First Name</label>
                  <input id="firstName" name="firstName" className="input" required placeholder="John" value={form.firstName} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input id="lastName" name="lastName" className="input" required placeholder="Doe" value={form.lastName} onChange={handleChange} />
                </div>
              </div>
              <div className={styles.row}>
                <div className="input-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" className="input" required placeholder="john@example.com" value={form.email} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" className="input" required placeholder="+234..." value={form.phone} onChange={handleChange} />
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="address">Address</label>
                <input id="address" name="address" className="input" required placeholder="Street address" value={form.address} onChange={handleChange} />
              </div>
              <div className={styles.row3}>
                <div className="input-group">
                  <label htmlFor="city">City</label>
                  <input id="city" name="city" className="input" required placeholder="Lagos" value={form.city} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="state">State</label>
                  <input id="state" name="state" className="input" required placeholder="Lagos" value={form.state} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="zip">Zip Code</label>
                  <input id="zip" name="zip" className="input" placeholder="100001" value={form.zip} onChange={handleChange} />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                <CreditCard size={18} /> Payment Details
              </h3>
              <p className={styles.simNotice}>This is a simulated checkout — no real charges will be made.</p>
              <div className="input-group">
                <label htmlFor="cardNumber">Card Number</label>
                <input id="cardNumber" name="cardNumber" className="input" required placeholder="4242 4242 4242 4242" value={form.cardNumber} onChange={handleChange} />
              </div>
              <div className={styles.row}>
                <div className="input-group">
                  <label htmlFor="cardExpiry">Expiry Date</label>
                  <input id="cardExpiry" name="cardExpiry" className="input" required placeholder="MM/YY" value={form.cardExpiry} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label htmlFor="cardCvc">CVC</label>
                  <input id="cardCvc" name="cardCvc" className="input" required placeholder="123" value={form.cardCvc} onChange={handleChange} />
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn--primary btn--full btn--lg" disabled={processing}>
              {processing ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                <>Place Order — {formatPrice(getTotal())}</>
              )}
            </button>
          </div>

          {/* Order Summary */}
          <aside className={styles.summary}>
            <h3 className={styles.summaryTitle}>Order Summary</h3>
            <div className={styles.summaryItems}>
              {items.map((item) => (
                <div key={item.id} className={styles.summaryItem}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className={styles.summaryDivider}></div>
            <div className={styles.summaryRow}><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
            <div className={styles.summaryRow}><span>Shipping</span><span>{getShipping() === 0 ? 'Free' : formatPrice(getShipping())}</span></div>
            <div className={styles.summaryRow}><span>VAT (7.5%)</span><span>{formatPrice(getTax())}</span></div>
            <div className={styles.summaryDivider}></div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}><span>Total</span><span>{formatPrice(getTotal())}</span></div>
          </aside>
        </form>
      </div>
    </div>
  );
}
