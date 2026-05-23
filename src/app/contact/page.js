'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/utils';
import styles from './contact.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'general', message: '', preferredContact: 'email' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      type: form.subject === 'quote' ? 'quote_request' : form.subject === 'consultation' ? 'consultation_booking' : 'contact',
      timestamp: new Date().toISOString(),
      customer: { name: form.name, email: form.email, phone: form.phone },
      message: form.message,
      preferredContact: form.preferredContact,
      source: 'contact_form',
    };
    console.log('Contact Payload:', JSON.stringify(payload, null, 2));
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Get in Touch</span>
          <h1 className={styles.heroTitle}>Let&apos;s Start Your Project</h1>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          {/* Form */}
          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.thankYou}>
                <div className={styles.checkIcon}>✓</div>
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. Our team will respond within 24 hours.</p>
                <button className="btn btn--primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <h2 className={styles.formTitle}>Send Us a Message</h2>
                <div className={styles.row}>
                  <div className="input-group"><label htmlFor="contact-name">Full Name</label><input id="contact-name" name="name" className="input" required placeholder="Your full name" value={form.name} onChange={handleChange} /></div>
                  <div className="input-group"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" className="input" required placeholder="your@email.com" value={form.email} onChange={handleChange} /></div>
                </div>
                <div className={styles.row}>
                  <div className="input-group"><label htmlFor="contact-phone">Phone</label><input id="contact-phone" name="phone" type="tel" className="input" placeholder="+234..." value={form.phone} onChange={handleChange} /></div>
                  <div className="input-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <select id="contact-subject" name="subject" className="input select" value={form.subject} onChange={handleChange}>
                      <option value="general">General Inquiry</option>
                      <option value="quote">Request a Quote</option>
                      <option value="consultation">Book Consultation</option>
                      <option value="support">After-Sales Support</option>
                    </select>
                  </div>
                </div>
                <div className="input-group"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" className="input textarea" required placeholder="Tell us about your project or question..." value={form.message} onChange={handleChange}></textarea></div>
                <div className="input-group">
                  <label>Preferred Contact Method</label>
                  <div className={styles.radioGroup}>
                    {['email', 'phone', 'whatsapp'].map(opt => (
                      <label key={opt} className={styles.radioLabel}>
                        <input type="radio" name="preferredContact" value={opt} checked={form.preferredContact === opt} onChange={handleChange} />
                        <span>{opt.charAt(0).toUpperCase() + opt.slice(1)}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button type="submit" className="btn btn--primary btn--lg btn--full"><Send size={18} /> Send Message</button>
              </form>
            )}
          </div>

          {/* Info */}
          <aside className={styles.info}>
            <div className={styles.infoCard}>
              <h3>Contact Information</h3>
              <ul className={styles.infoList}>
                <li><MapPin size={18} /><div><strong>Showroom</strong><br />Osogbo – Ogbomoso Road,<br />Ifon, Osun State, Nigeria</div></li>
                <li><Phone size={18} /><div><strong>Phone</strong><br /><a href="tel:+2347034634461">+234 703 463 4461</a></div></li>
                <li><Mail size={18} /><div><strong>Email</strong><br /><a href="mailto:info@omakluxury.com">info@omakluxury.com</a></div></li>
                <li><Clock size={18} /><div><strong>Hours</strong><br />Mon–Sat: 8AM – 9PM<br />Sun: 12PM – 8PM</div></li>
              </ul>
              <a href={getWhatsAppLink('Hi OMAK! I have a question.')} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--full" style={{ marginTop: '1.5rem' }}>
                Chat on WhatsApp <ArrowRight size={16} />
              </a>
            </div>

            {/* Map */}
            <div className={styles.mapWrap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31520.442!2d4.85!3d7.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNDUnMDAuMCJOIDTCsDUxJzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '12px', filter: 'grayscale(1) contrast(1.1) opacity(0.8)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="OMAK Luxury Interiors Showroom Location"
              ></iframe>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
