'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { formatPrice, getDiscountPercent, categoryNames } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import productsData from '@/data/products.json';
import styles from './FeaturedProducts.module.css';

const featuredProducts = productsData.products.filter(p => p.featured);
const allCategories = ['all', ...new Set(featuredProducts.map(p => p.category))];

export default function FeaturedProducts() {
  const [activeFilter, setActiveFilter] = useState('all');
  const addItem = useCartStore((state) => state.addItem);

  const filtered = activeFilter === 'all'
    ? featuredProducts
    : featuredProducts.filter(p => p.category === activeFilter);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <section className={`section ${styles.section}`} id="featured-products">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Curated Selection</span>
          <h2 className="section-heading__title">Featured Pieces</h2>
          <div className="section-heading__divider"></div>
          <p className="section-heading__subtitle">
            Handpicked luxury furniture for the most discerning interiors
          </p>
        </div>

        {/* Filter Pills */}
        <div className={styles.filters}>
          {allCategories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterPill} ${activeFilter === cat ? styles.active : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat === 'all' ? 'All' : categoryNames[cat] || cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className={styles.grid}>
          {filtered.map((product) => {
            const discount = getDiscountPercent(product.price, product.compareAtPrice);
            return (
              <Link href={`/shop/${product.slug}`} key={product.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={styles.image}
                  />
                  {/* Badges */}
                  <div className={styles.badges}>
                    {product.tags.includes('new') && (
                      <span className="badge badge--new">New</span>
                    )}
                    {discount > 0 && (
                      <span className="badge badge--sale">-{discount}%</span>
                    )}
                  </div>
                  {/* Add to Cart Overlay */}
                  <button
                    className={styles.addToCart}
                    onClick={(e) => handleAddToCart(e, product)}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    <span>Add to Cart</span>
                  </button>
                </div>

                <div className={styles.info}>
                  <div className={styles.rating}>
                    <Star size={14} fill="var(--color-gold)" stroke="var(--color-gold)" />
                    <span>{product.rating}</span>
                    <span className={styles.reviewCount}>({product.reviewCount})</span>
                  </div>
                  <h3 className={styles.name}>{product.name}</h3>
                  <p className={styles.desc}>{product.shortDescription}</p>
                  <div className={styles.pricing}>
                    <span className={styles.price}>{formatPrice(product.price)}</span>
                    {product.compareAtPrice && (
                      <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.viewAll}>
          <Link href="/shop" className="btn btn--secondary">
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
