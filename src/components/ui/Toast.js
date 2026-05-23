'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Heart, Info, X } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';
import styles from './Toast.module.css';

const icons = {
  success: <CheckCircle size={18} />,
  wishlist: <Heart size={18} />,
  info: <Info size={18} />,
  error: <X size={18} />,
};

export default function ToastContainer() {
  const toasts = useToastStore(s => s.toasts);
  const removeToast = useToastStore(s => s.removeToast);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className={styles.container} aria-live="polite" aria-label="Notifications">
      {toasts.map(toast => (
        <div key={toast.id} className={`${styles.toast} ${styles[toast.type] || styles.info}`}>
          <span className={styles.icon}>{icons[toast.type] || icons.info}</span>
          <span className={styles.message}>{toast.message}</span>
          <button
            className={styles.close}
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
