import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import projectsData from '@/data/projects.json';
import styles from './PortfolioPreview.module.css';

const featured = projectsData.projects.filter(p => p.featured).slice(0, 3);

export default function PortfolioPreview() {
  return (
    <section className={`section ${styles.section}`} id="portfolio-preview">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__label">Our Work</span>
          <h2 className="section-heading__title">Design Transformations</h2>
          <div className="section-heading__divider"></div>
          <p className="section-heading__subtitle">
            See how we turn visions into breathtaking reality
          </p>
        </div>

        <div className={styles.grid}>
          {featured.map((project, i) => (
            <Link
              href={`/portfolio/${project.slug}`}
              key={project.id}
              className={`${styles.card} ${i === 0 ? styles.cardLarge : ''}`}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={project.afterImage}
                  alt={project.title}
                  fill
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 30vw"}
                  className={styles.image}
                />
                <div className={styles.overlay}></div>
              </div>
              <div className={styles.content}>
                <span className={styles.type}>{project.type}</span>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={styles.location}>{project.location}</span>
              </div>
              <div className={styles.arrow}>
                <ArrowRight size={20} strokeWidth={1.5} />
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/portfolio" className="btn btn--secondary">
            View Full Portfolio
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
