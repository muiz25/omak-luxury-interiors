import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Ruler } from 'lucide-react';
import styles from './CTASection.module.css';

export default function CTASection() {
  return (
    <section className={styles.section} id="cta-section">
      <div className={styles.bgImage}>
        <Image
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80"
          alt="Luxury interior"
          fill
          sizes="100vw"
          className={styles.img}
        />
      </div>
      <div className={styles.overlay}></div>
      
      <div className={`container ${styles.content}`}>
        <span className={styles.label}>Ready to Transform?</span>
        <h2 className={styles.title}>Let Us Design Your Dream Space</h2>
        <p className={styles.subtitle}>
          Schedule a free consultation with our design team and bring your vision to life.
          We handle everything from concept to installation.
        </p>
        <div className={styles.ctas}>
          <Link href="/contact" className="btn btn--primary btn--lg">
            <Calendar size={18} />
            Book Free Consultation
          </Link>
          <Link href="/contact" className="btn btn--glass btn--lg">
            <Ruler size={18} />
            Request Measurement
          </Link>
        </div>
      </div>
    </section>
  );
}
