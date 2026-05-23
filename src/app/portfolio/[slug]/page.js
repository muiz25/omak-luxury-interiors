'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar, ArrowLeft } from 'lucide-react';
import projectsData from '@/data/projects.json';
import styles from './projectDetail.module.css';

export default function ProjectDetailPage() {
  const params = useParams();
  const project = projectsData.projects.find(p => p.slug === params.slug);

  if (!project) {
    return (
      <div style={{ paddingTop: 'calc(var(--nav-height) + 4rem)', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
        <h1>Project Not Found</h1>
        <Link href="/portfolio" className="btn btn--primary">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/portfolio" className={styles.back}><ArrowLeft size={16} /> Back to Portfolio</Link>

        <div className={styles.header}>
          <span className={styles.type}>{project.type}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <div className={styles.meta}>
            <span><MapPin size={16} /> {project.location}</span>
            <span><Calendar size={16} /> {project.completionDate}</span>
          </div>
        </div>

        {/* Before / After */}
        <div className={styles.comparison}>
          <div className={styles.comparisonItem}>
            <span className={styles.compLabel}>Before</span>
            <div className={styles.compImage}>
              <Image src={project.beforeImage} alt="Before" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover', borderRadius: '12px' }} />
            </div>
          </div>
          <div className={styles.comparisonItem}>
            <span className={styles.compLabel}>After</span>
            <div className={styles.compImage}>
              <Image src={project.afterImage} alt="After" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover', borderRadius: '12px' }} />
            </div>
          </div>
        </div>

        <div className={styles.description}>
          <h2>Project Overview</h2>
          <p>{project.description}</p>
        </div>

        {/* Gallery */}
        {project.galleryImages.length > 0 && (
          <div className={styles.gallery}>
            <h2>Gallery</h2>
            <div className={styles.galleryGrid}>
              {project.galleryImages.map((img, i) => (
                <div key={i} className={styles.galleryItem}>
                  <Image src={img} alt={`${project.title} detail ${i + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover', borderRadius: '12px' }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
