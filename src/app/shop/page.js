import { Suspense } from 'react';
import ShopContent from './ShopContent';

export const metadata = {
  title: 'Shop Collection',
  description: 'Browse our curated collection of luxury furniture — from premium sofas and beds to executive desks and dining sets. Free delivery on orders over ₦500,000.',
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh' }} />}>
      <ShopContent />
    </Suspense>
  );
}
