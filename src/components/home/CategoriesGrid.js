'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { categoryNames, categoryImages } from '@/lib/utils';
import productsData from '@/data/products.json';
import styles from './CategoriesGrid.module.css';

const categories = Object.entries(categoryNames).map(([key, name]) => {
  const count = productsData.products.filter(p => p.category === key).length;
  return { key, name, image: categoryImages[key], count };
});

export default function CategoriesGrid() {
  return (
    <section className={`section ${styles.section}`} id="categories-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Collections</span>
          <h2 className="section-heading__title">Explore by Category</h2>
          <div className="section-heading__divider"></div>
          <p className="section-heading__subtitle">
            Discover furniture collections curated for every room and lifestyle
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <Link
              href={`/shop?category=${cat.key}`}
              key={cat.key}
              className={styles.card}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={styles.image}
                />
                <div className={styles.cardOverlay}></div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{cat.name}</h3>
                <span className={styles.cardCount}>{cat.count} {cat.count === 1 ? 'piece' : 'pieces'}</span>
              </div>
              <div className={styles.cardArrow}>
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
