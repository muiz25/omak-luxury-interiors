'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import projectsData from '@/data/projects.json';
import styles from './portfolio.module.css';

const allProjects = projectsData.projects;
const types = ['All', ...new Set(allProjects.map(p => p.type))];

export default function PortfolioPage() {
  const [activeType, setActiveType] = useState('All');
  const filtered = activeType === 'All' ? allProjects : allProjects.filter(p => p.type === activeType);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80" alt="Portfolio" fill sizes="100vw" className={styles.heroImg} priority />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Our Portfolio</span>
          <h1 className={styles.heroTitle}>Design Transformations</h1>
          <p className={styles.heroSub}>Explore our completed luxury projects across Nigeria</p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-4xl)' }}>
        {/* Filters */}
        <div className={styles.filters}>
          {types.map(type => (
            <button key={type} className={`${styles.filterPill} ${activeType === type ? styles.active : ''}`} onClick={() => setActiveType(type)}>
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map((project) => (
            <Link href={`/portfolio/${project.slug}`} key={project.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image src={project.afterImage} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.image} />
                <div className={styles.cardOverlay}></div>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.cardType}>{project.type}</span>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <span className={styles.cardLocation}>{project.location}</span>
              </div>
              <div className={styles.cardArrow}><ArrowRight size={20} /></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
