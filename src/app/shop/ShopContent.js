'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Star, Filter, X, Search } from 'lucide-react';
import { formatPrice, getDiscountPercent, categoryNames } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import WishlistButton from '@/components/ui/WishlistButton';
import productsData from '@/data/products.json';
import styles from './shop.module.css';

const allProducts = productsData.products;
const categories = Object.entries(categoryNames);
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

function highlight(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? <mark key={i} className={styles.highlight}>{part}</mark> : part
  );
}

export default function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchInputRef = useRef(null);

  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  // Sync URL params → state
  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('q') || '';
    if (cat) setActiveCategory(cat);
    setSearchQuery(q);
    if (q && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchParams]);

  // Filter by category
  let filtered = activeCategory === 'all'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  // Filter by search query
  const q = searchQuery.trim().toLowerCase();
  if (q) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.materials.some(m => m.toLowerCase().includes(q))
    );
  }

  // Sort
  switch (sortBy) {
    case 'price-asc':
      filtered = [...filtered].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered = [...filtered].sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filtered = [...filtered].filter(p => p.tags.includes('new')).concat(
        [...filtered].filter(p => !p.tags.includes('new'))
      );
      break;
    default:
      filtered = [...filtered].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (activeCategory !== 'all') params.set('category', activeCategory);
    router.push(`/shop?${params.toString()}`);
  };

  const clearSearch = () => {
    setSearchQuery('');
    router.push(activeCategory !== 'all' ? `/shop?category=${activeCategory}` : '/shop');
  };

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <div className={styles.hero}>
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80"
          alt="OMAK Shop"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Shop Collection</h1>
          <p className={styles.heroSubtitle}>Discover our curated luxury furniture collection</p>

          {/* Hero Search Bar */}
          <form onSubmit={handleSearchSubmit} className={styles.heroSearch}>
            <Search size={18} className={styles.heroSearchIcon} strokeWidth={1.5} />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sofas, marble, bedroom..."
              className={styles.heroSearchInput}
              aria-label="Search products"
              id="shop-search-input"
            />
            {searchQuery && (
              <button type="button" className={styles.heroSearchClear} onClick={clearSearch} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
            <button type="submit" className={styles.heroSearchBtn} aria-label="Submit search">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className={`container ${styles.container}`}>
        {/* Active Search Banner */}
        {searchQuery && (
          <div className={styles.searchBanner}>
            <span>
              Showing <strong>{filtered.length}</strong> result{filtered.length !== 1 ? 's' : ''} for &ldquo;<strong>{searchQuery}</strong>&rdquo;
            </span>
            <button className={styles.clearSearchBtn} onClick={clearSearch}>
              <X size={14} /> Clear search
            </button>
          </div>
        )}

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
              <Filter size={18} />
              Filters
            </button>
            <span className={styles.resultCount}>
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            </span>
          </div>
          <div className={styles.toolbarRight}>
            <select
              className={`input select ${styles.sortSelect}`}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.layout}>
          {/* Sidebar Filters */}
          <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}>
            <div className={styles.sidebarHeader}>
              <h3>Filters</h3>
              <button className={styles.closeSidebar} onClick={() => setShowFilters(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Inline Search in Sidebar */}
            <form onSubmit={handleSearchSubmit} className={styles.sidebarSearch}>
              <Search size={15} strokeWidth={1.5} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className={styles.sidebarSearchInput}
                aria-label="Search in sidebar"
                id="sidebar-search-input"
              />
              {searchQuery && (
                <button type="button" onClick={clearSearch} aria-label="Clear">
                  <X size={14} />
                </button>
              )}
            </form>

            <div className={styles.filterGroup}>
              <h4 className={styles.filterTitle}>Category</h4>
              <button
                className={`${styles.filterOption} ${activeCategory === 'all' ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                All Products
                <span className={styles.filterCount}>{allProducts.length}</span>
              </button>
              {categories.map(([key, name]) => {
                const count = allProducts.filter(p => p.category === key).length;
                return (
                  <button
                    key={key}
                    className={`${styles.filterOption} ${activeCategory === key ? styles.filterActive : ''}`}
                    onClick={() => setActiveCategory(key)}
                  >
                    {name}
                    <span className={styles.filterCount}>{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Product Grid */}
          <div className={styles.gridWrapper}>
            {filtered.length === 0 ? (
              <div className={styles.emptyState}>
                <Search size={48} strokeWidth={1} />
                <h3>No products found</h3>
                <p>
                  {searchQuery
                    ? `No results for "${searchQuery}". Try a different term.`
                    : 'No products in this category yet.'}
                </p>
                <button className="btn btn--primary" onClick={clearSearch}>
                  View All Products
                </button>
              </div>
            ) : (
              <div className={styles.grid}>
                {filtered.map((product) => {
                  const discount = getDiscountPercent(product.price, product.compareAtPrice);
                  return (
                    <Link href={`/shop/${product.slug}`} key={product.id} className={styles.card}>
                      <div className={styles.imageWrap}>
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 33vw"
                          className={styles.image}
                        />
                        <div className={styles.badges}>
                          {product.tags.includes('new') && <span className="badge badge--new">New</span>}
                          {discount > 0 && <span className="badge badge--sale">-{discount}%</span>}
                        </div>
                        <WishlistButton product={product} className={styles.wishlistBtn} />
                        <button
                          className={styles.addToCart}
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem(product); }}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          <ShoppingBag size={16} /> Add to Cart
                        </button>
                      </div>
                      <div className={styles.info}>
                        <div className={styles.rating}>
                          <Star size={13} fill="var(--color-gold)" stroke="var(--color-gold)" />
                          <span>{product.rating}</span>
                          <span className={styles.reviewCount}>({product.reviewCount})</span>
                        </div>
                        <h3 className={styles.name}>
                          {searchQuery ? highlight(product.name, searchQuery) : product.name}
                        </h3>
                        <div className={styles.pricing}>
                          <span className={styles.price}>{formatPrice(product.price)}</span>
                          {product.compareAtPrice && (
                            <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
