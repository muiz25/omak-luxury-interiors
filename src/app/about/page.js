import Image from 'next/image';
import Link from 'next/link';
import { Palette, Hammer, Maximize, Truck, ArrowRight } from 'lucide-react';
import styles from './about.module.css';

export const metadata = {
  title: 'About Us',
  description: 'Learn about OMAK Luxury Interiors — our story, our mission, and our commitment to crafting extraordinary living spaces with premium furniture.',
};

const services = [
  { icon: Palette, title: 'Interior Design', desc: 'Our design team creates bespoke interiors that reflect your personality, lifestyle, and aspirations. From concept to execution, we bring your vision to life.' },
  { icon: Hammer, title: 'Custom Fabrication', desc: 'When the perfect piece doesn\'t exist, we create it. Our artisan workshop produces custom furniture tailored to your exact specifications and space.' },
  { icon: Maximize, title: 'Space Planning', desc: 'We optimize every square meter of your space, ensuring furniture placement maximizes flow, functionality, and aesthetic impact.' },
  { icon: Truck, title: 'White-Glove Delivery', desc: 'Our delivery team handles every piece with care — from showroom to your door, including assembly, placement, and packaging removal.' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80" alt="OMAK showroom" fill sizes="100vw" className={styles.heroImg} priority />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Our Story</span>
          <h1 className={styles.heroTitle}>Where Elegance Meets Craftsmanship</h1>
        </div>
      </section>

      {/* Story */}
      <section className={`section ${styles.story}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyImage}>
              <Image src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80" alt="Luxury interior detail" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover', borderRadius: '12px' }} />
            </div>
            <div className={styles.storyContent}>
              <span className="section-heading__label" style={{ textAlign: 'left' }}>Founded in 2015</span>
              <h2>A Decade of Excellence in Luxury Living</h2>
              <div className="gold-line" style={{ margin: '1.5rem 0' }}></div>
              <p>OMAK Luxury Interiors was born from a simple belief: that the spaces we inhabit shape who we become. Founded in Osun State, Nigeria, we set out to bridge the gap between world-class furniture design and the Nigerian market.</p>
              <p>Over the past decade, we have grown from a small showroom into the region&apos;s most trusted destination for luxury furniture. We partner with artisans across three continents to source materials and designs that meet our exacting standards.</p>
              <p>Today, our portfolio spans over 500 completed projects — from intimate apartments to sprawling estates, from boutique hotels to prestigious corporate offices. Each project reinforces our commitment to quality, authenticity, and transformative design.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`section section--beige`}>
        <div className="container">
          <div className="section-heading">
            <span className="section-heading__label">What We Offer</span>
            <h2 className="section-heading__title">Our Services</h2>
            <div className="section-heading__divider"></div>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section section--dark`} style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <h2 style={{ color: 'var(--color-cream)', marginBottom: '1rem' }}>Ready to Begin Your Project?</h2>
          <p style={{ color: 'var(--color-medium-gray)', marginBottom: '2rem' }}>Schedule a complimentary consultation and let us bring your vision to life.</p>
          <Link href="/contact" className="btn btn--primary btn--lg">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
