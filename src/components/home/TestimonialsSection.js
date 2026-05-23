'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import testimonialsData from '@/data/testimonials.json';
import styles from './TestimonialsSection.module.css';

const featured = testimonialsData.testimonials.filter(t => t.featured);

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % featured.length);
    }, 5000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleNav = (index) => {
    clearInterval(intervalRef.current);
    setCurrent(index);
    startAutoPlay();
  };

  const goNext = () => handleNav((current + 1) % featured.length);
  const goPrev = () => handleNav((current - 1 + featured.length) % featured.length);

  return (
    <section className={`section section--dark ${styles.section}`} id="testimonials-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Testimonials</span>
          <h2 className="section-heading__title">What Our Clients Say</h2>
          <div className="section-heading__divider"></div>
        </div>

        <div className={styles.carousel}>
          <div className={styles.card} key={current}>
            <Quote className={styles.quoteIcon} size={48} strokeWidth={1} />
            
            {/* Stars */}
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < featured[current].rating ? 'var(--color-gold)' : 'transparent'}
                  stroke={i < featured[current].rating ? 'var(--color-gold)' : 'var(--color-warm-gray)'}
                />
              ))}
            </div>

            <p className={styles.reviewText}>
              &ldquo;{featured[current].reviewText}&rdquo;
            </p>

            <div className={styles.client}>
              <div className={styles.clientAvatar}>
                <Image
                  src={featured[current].profileImage}
                  alt={featured[current].clientName}
                  width={56}
                  height={56}
                  className={styles.avatarImg}
                />
              </div>
              <div>
                <div className={styles.clientName}>{featured[current].clientName}</div>
                <div className={styles.clientTitle}>{featured[current].clientTitle}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className={styles.nav}>
            <button onClick={goPrev} className={styles.navBtn} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <div className={styles.dots}>
              {featured.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => handleNav(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={goNext} className={styles.navBtn} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
