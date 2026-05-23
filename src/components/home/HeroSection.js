'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './HeroSection.module.css';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80',
    title: 'Where Elegance\nMeets Craftsmanship',
    subtitle: 'Curated luxury furniture for extraordinary living spaces',
  },
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80',
    title: 'Transform Your\nLiving Space',
    subtitle: 'Bespoke interior design tailored to your vision',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80',
    title: 'Timeless Design,\nUncompromising Quality',
    subtitle: 'Handcrafted pieces that tell your story',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      goToSlide((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [current]);

  const goToSlide = (index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  return (
    <section className={styles.hero} id="hero-section">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`${styles.bgSlide} ${index === current ? styles.active : ''}`}
        >
          <Image
            src={slide.image}
            alt={`OMAK Luxury Interiors showroom ${index + 1}`}
            fill
            priority={index === 0}
            quality={85}
            sizes="100vw"
            className={styles.bgImage}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className={styles.overlay}></div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.label}>OMAK Luxury Interiors</div>
        <h1 className={styles.title} key={current}>
          {slides[current].title.split('\n').map((line, i) => (
            <span key={i} className={styles.titleLine}>{line}</span>
          ))}
        </h1>
        <p className={styles.subtitle} key={`sub-${current}`}>
          {slides[current].subtitle}
        </p>
        <div className={styles.ctas}>
          <Link href="/shop" className="btn btn--primary btn--lg">
            Shop Collection
            <ArrowRight size={18} />
          </Link>
          <Link href="/contact" className="btn btn--glass btn--lg">
            Book Consultation
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={() => goToSlide((current - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={() => goToSlide((current + 1) % slides.length)}
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className={styles.dots}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === current ? styles.dotActive : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine}></div>
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
