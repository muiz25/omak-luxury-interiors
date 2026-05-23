'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import productsData from '@/data/products.json';
import styles from './SearchBar.module.css';

const allProducts = productsData.products;

function searchProducts(query) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.shortDescription.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.materials.some(m => m.toLowerCase().includes(q))
  ).slice(0, 6);
}

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const router = useRouter();

  // Run search on query change
  useEffect(() => {
    setResults(searchProducts(query));
  }, [query]);

  // Open → focus input
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        handleClose();
      }
    };
    if (open) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const handleClose = () => {
    setOpen(false);
    setQuery('');
    setResults([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
      handleClose();
    }
  };

  const handleResultClick = () => handleClose();

  return (
    <div ref={containerRef} className={styles.wrapper}>
      {/* Trigger Button */}
      <button
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label="Search products"
        id="search-trigger-btn"
      >
        <Search size={20} strokeWidth={1.5} />
      </button>

      {/* Search Overlay */}
      {open && (
        <div className={styles.overlay} role="dialog" aria-label="Product search">
          <form onSubmit={handleSubmit} className={styles.inputRow}>
            <Search size={18} className={styles.inputIcon} strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search furniture, materials, rooms..."
              className={styles.input}
              aria-label="Search products"
              id="navbar-search-input"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button
              type="button"
              className={styles.closeBtn}
              onClick={handleClose}
              aria-label="Close search"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </form>

          {/* Dropdown Results */}
          {query.trim().length >= 2 && (
            <div className={styles.dropdown}>
              {results.length > 0 ? (
                <>
                  <p className={styles.dropdownLabel}>
                    {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
                  </p>
                  <ul className={styles.resultsList}>
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/shop/${product.slug}`}
                          className={styles.resultItem}
                          onClick={handleResultClick}
                        >
                          <div className={styles.resultImage}>
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              sizes="56px"
                              style={{ objectFit: 'cover' }}
                            />
                          </div>
                          <div className={styles.resultInfo}>
                            <span className={styles.resultName}>{product.name}</span>
                            <span className={styles.resultCategory}>
                              {product.category.replace(/-/g, ' ')}
                            </span>
                          </div>
                          <span className={styles.resultPrice}>{formatPrice(product.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/shop?q=${encodeURIComponent(query.trim())}`}
                    className={styles.viewAll}
                    onClick={handleResultClick}
                  >
                    View all results for &ldquo;{query}&rdquo;
                    <ArrowRight size={14} />
                  </Link>
                </>
              ) : (
                <div className={styles.noResults}>
                  <p>No products found for &ldquo;{query}&rdquo;</p>
                  <span>Try searching for a room, material, or style</span>
                </div>
              )}
            </div>
          )}

          {/* Quick Suggestions (when input is empty) */}
          {!query && (
            <div className={styles.dropdown}>
              <p className={styles.dropdownLabel}>Popular searches</p>
              <div className={styles.suggestions}>
                {['Sofa', 'Marble', 'Bedroom', 'Leather', 'Walnut', 'Outdoor'].map((s) => (
                  <button
                    key={s}
                    className={styles.suggestionPill}
                    onClick={() => setQuery(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
