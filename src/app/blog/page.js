'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clock, ArrowRight, X } from 'lucide-react';
import styles from './blog.module.css';

const blogPosts = [
  {
    id: 1,
    title: '5 Minimalist Living Room Layouts for Modern Nigerian Homes',
    excerpt: 'Discover how to create a serene, clutter-free living room that maximizes space while maintaining an atmosphere of luxury and warmth.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    category: 'Interior Design',
    date: 'May 15, 2026',
    readTime: '6 min read',
  },
  {
    id: 2,
    title: 'Choosing the Right Wood for Custom Wardrobes',
    excerpt: 'From American walnut to African mahogany, learn which timber species offers the best combination of beauty, durability, and value for your dream wardrobe.',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&q=80',
    category: 'Materials Guide',
    date: 'May 8, 2026',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'The Art of Mixing Textures: Velvet, Marble & Brass',
    excerpt: 'Our design team reveals the secrets to combining contrasting materials for a cohesive, layered look that defines contemporary luxury.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    category: 'Design Tips',
    date: 'April 28, 2026',
    readTime: '5 min read',
  },
];

export default function BlogPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Journal</span>
          <h1 className={styles.heroTitle}>Design Inspiration & Insights</h1>
          <p className={styles.heroSub}>Expert advice on luxury living, interior design, and craftsmanship</p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-4xl)' }}>
        <div className={styles.grid}>
          {blogPosts.map((post) => (
            <article key={post.id} className={styles.card} onClick={() => setShowModal(true)}>
              <div className={styles.imageWrap}>
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className={styles.image} />
                <span className={styles.category}>{post.category}</span>
              </div>
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span>{post.date}</span>
                  <span><Clock size={14} /> {post.readTime}</span>
                </div>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <span className={styles.readMore}>
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Coming Soon Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowModal(false)}><X size={20} /></button>
            <h2 className={styles.modalTitle}>Coming Soon</h2>
            <p className={styles.modalText}>Our editorial team is crafting this article. Sign up for our newsletter to get early access to new content.</p>
            <form className={styles.modalForm} onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
              <input type="email" className="input" placeholder="Your email address" required />
              <button type="submit" className="btn btn--primary btn--full">Get Early Access</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
