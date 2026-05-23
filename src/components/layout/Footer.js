'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { IconInstagram, IconFacebook, IconTwitter } from '@/components/ui/SocialIcons';
import styles from './Footer.module.css';

const quickLinks = [
  { href: '/shop', label: 'Shop All' },
  { href: '/about', label: 'Our Story' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const categories = [
  { href: '/shop?category=living-room', label: 'Living Room' },
  { href: '/shop?category=bedroom', label: 'Bedroom' },
  { href: '/shop?category=dining', label: 'Dining' },
  { href: '/shop?category=office', label: 'Office' },
  { href: '/shop?category=outdoor', label: 'Outdoor' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="site-footer">
      <div className={styles.inner}>
        {/* Top Section */}
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoMark}>OMAK</span>
              <span className={styles.logoSub}>Luxury Interiors</span>
            </Link>
            <p className={styles.brandDesc}>
              Crafting extraordinary living spaces with curated luxury furniture 
              and bespoke interior design services since 2015.
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <IconInstagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <IconFacebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <IconTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Categories</h4>
            <ul className={styles.linkList}>
              {categories.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Visit Us</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={16} strokeWidth={1.5} />
                <span>Osogbo – Ogbomoso Road,<br />Ifon, Osun State, Nigeria</span>
              </li>
              <li>
                <Phone size={16} strokeWidth={1.5} />
                <a href="tel:+2347034634461">+234 703 463 4461</a>
              </li>
              <li>
                <Mail size={16} strokeWidth={1.5} />
                <a href="mailto:info@omakluxury.com">info@omakluxury.com</a>
              </li>
              <li>
                <Clock size={16} strokeWidth={1.5} />
                <span>Mon–Sat: 8AM – 9PM<br />Sun: 12PM – 8PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className={styles.newsletter}>
          <div className={styles.newsletterContent}>
            <h4 className={styles.newsletterTitle}>Stay Inspired</h4>
            <p className={styles.newsletterDesc}>
              Subscribe for exclusive launches, design inspiration, and private sale access.
            </p>
          </div>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className={styles.newsletterInput}
              aria-label="Email for newsletter"
            />
            <button type="submit" className={styles.newsletterBtn} aria-label="Subscribe">
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </form>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} OMAK Luxury Interiors. All rights reserved.
          </p>
          <div className={styles.legal}>
            <Link href="/contact">Privacy Policy</Link>
            <Link href="/contact">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
