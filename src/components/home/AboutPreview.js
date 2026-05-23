import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Users, CheckCircle } from 'lucide-react';
import styles from './AboutPreview.module.css';

const stats = [
  { number: '10+', label: 'Years Experience' },
  { number: '500+', label: 'Projects Delivered' },
  { number: '100%', label: 'Client Satisfaction' },
  { number: '50+', label: 'Expert Artisans' },
];

export default function AboutPreview() {
  return (
    <section className={`section ${styles.section}`} id="about-preview">
      <div className="container">
        <div className={styles.grid}>
          {/* Image Side */}
          <div className={styles.imageCol}>
            <div className={styles.imageMain}>
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="OMAK luxury showroom interior"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.img}
              />
            </div>
            <div className={styles.imageAccent}>
              <Image
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80"
                alt="Craftsmanship detail"
                fill
                sizes="200px"
                className={styles.img}
              />
            </div>
            {/* Floating Badge */}
            <div className={styles.floatingBadge}>
              <Award size={24} stroke="var(--color-gold)" />
              <span>Award-Winning<br />Design Studio</span>
            </div>
          </div>

          {/* Content Side */}
          <div className={styles.contentCol}>
            <span className="section-heading__label" style={{ textAlign: 'left' }}>Our Story</span>
            <h2 className={styles.title}>Crafting Extraordinary Spaces Since 2015</h2>
            <div className="gold-line" style={{ margin: 'var(--space-lg) 0' }}></div>
            <p className={styles.text}>
              At OMAK Luxury Interiors, we believe that exceptional furniture does more 
              than fill a room — it transforms how you live, work, and entertain. Founded 
              with a passion for uncompromising quality, we source and craft pieces that 
              blend timeless elegance with contemporary sophistication.
            </p>
            <p className={styles.text}>
              From our showroom in Osun State, we serve discerning clients across Nigeria, 
              delivering bespoke interior solutions that reflect individual taste and lifestyle 
              aspirations.
            </p>

            {/* Stats */}
            <div className={styles.stats}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statNumber}>{stat.number}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn btn--secondary">
              Discover Our Story
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
