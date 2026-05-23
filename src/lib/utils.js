/**
 * OMAK Luxury Interiors — Utility Functions
 */

/**
 * Format price in Nigerian Naira
 */
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate discount percentage
 */
export function getDiscountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/**
 * Generate a simple order ID
 */
export function generateOrderId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `OMK-${date}-${random}`;
}

/**
 * Slugify a string
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate text to a max length
 */
export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Category display names mapping
 */
export const categoryNames = {
  'living-room': 'Living Room',
  'bedroom': 'Bedroom',
  'office': 'Office',
  'dining': 'Dining',
  'kitchen': 'Kitchen',
  'tv-consoles': 'TV Consoles',
  'wardrobes': 'Wardrobes',
  'outdoor': 'Outdoor',
};

/**
 * Category images mapping (Unsplash)
 */
export const categoryImages = {
  'living-room': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
  'bedroom': 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
  'office': 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&q=80',
  'dining': 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&q=80',
  'kitchen': 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  'tv-consoles': 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80',
  'wardrobes': 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&q=80',
  'outdoor': 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&q=80',
};

/**
 * Get product count per category
 */
export function getProductCountByCategory(products) {
  const counts = {};
  products.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
}

/**
 * WhatsApp link generator
 */
export function getWhatsAppLink(message = '') {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2347034634461';
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${number}${message ? `?text=${encodedMessage}` : ''}`;
}

/**
 * Scroll to element smoothly
 */
export function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
