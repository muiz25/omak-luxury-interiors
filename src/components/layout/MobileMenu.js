'use client';

import Link from 'next/link';
import { X } from 'lucide-react';
import { IconInstagram, IconFacebook, IconTwitter } from '@/components/ui/SocialIcons';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ isOpen, onClose, links }) {
  return (
    <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`} onClick={onClose}>
      <div className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`} onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close menu">
          <X size={24} strokeWidth={1.5} />
        </button>

        {/* Logo */}
        <div className={styles.header}>
          <span className={styles.logoMark}>OMAK</span>
          <span className={styles.logoSub}>Luxury Interiors</span>
        </div>

        {/* Navigation Links */}
        <nav className={styles.nav}>
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.navLink}
              style={{ animationDelay: isOpen ? `${(index + 1) * 0.08}s` : '0s' }}
              onClick={onClose}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className={styles.cta}>
          <Link href="/contact" className="btn btn--primary btn--full" onClick={onClose}>
            Book Consultation
          </Link>
        </div>

        {/* Socials */}
        <div className={styles.socials}>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <IconInstagram size={20} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <IconFacebook size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <IconTwitter size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}
