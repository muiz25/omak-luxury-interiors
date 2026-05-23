'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Star, Minus, Plus, Heart, Truck, Shield, RotateCcw, MessageCircle } from 'lucide-react';
import { formatPrice, getDiscountPercent, getWhatsAppLink } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import productsData from '@/data/products.json';
import styles from './product.module.css';

export default function ProductPage() {
  const params = useParams();
  const product = productsData.products.find(p => p.slug === params.slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1>Product Not Found</h1>
        <Link href="/shop" className="btn btn--primary">Back to Shop</Link>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const relatedProducts = productsData.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const whatsappLink = getWhatsAppLink(`Hi OMAK! I'm interested in the ${product.name} (${formatPrice(product.price)}). Can you tell me more?`);

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop</Link>
          <span>/</span>
          <span className={styles.breadcrumbCurrent}>{product.name}</span>
        </nav>

        {/* Product Detail */}
        <div className={styles.detail}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.mainImg}
              />
              {discount > 0 && <span className={`badge badge--sale ${styles.saleBadge}`}>-{discount}%</span>}
            </div>
            <div className={styles.thumbnails}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${i === selectedImage ? styles.thumbActive : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <Image src={img} alt={`${product.name} view ${i + 1}`} fill sizes="100px" className={styles.thumbImg} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className={styles.info}>
            <div className={styles.ratingRow}>
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'var(--color-gold)' : 'transparent'} stroke="var(--color-gold)" />
                ))}
              </div>
              <span className={styles.ratingText}>{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.shortDesc}>{product.shortDescription}</p>

            <div className={styles.priceBlock}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {product.compareAtPrice && (
                <span className={styles.comparePrice}>{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>

            <div className={styles.divider}></div>

            <p className={styles.longDesc}>{product.longDescription}</p>

            {/* Dimensions */}
            <div className={styles.specGroup}>
              <h4 className={styles.specTitle}>Dimensions</h4>
              <div className={styles.specs}>
                <div className={styles.spec}><span>Width</span><span>{product.dimensions.width}</span></div>
                <div className={styles.spec}><span>Depth</span><span>{product.dimensions.depth}</span></div>
                <div className={styles.spec}><span>Height</span><span>{product.dimensions.height}</span></div>
              </div>
            </div>

            {/* Materials */}
            <div className={styles.specGroup}>
              <h4 className={styles.specTitle}>Materials</h4>
              <div className={styles.materials}>
                {product.materials.map((mat) => (
                  <span key={mat} className={styles.material}>{mat}</span>
                ))}
              </div>
            </div>

            <div className={styles.divider}></div>

            {/* Add to Cart */}
            <div className={styles.addSection}>
              <div className={styles.quantityControl}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
              </div>
              <button className="btn btn--primary btn--lg" style={{ flex: 1 }} onClick={handleAddToCart}>
                <ShoppingBag size={18} />
                Add to Cart — {formatPrice(product.price * quantity)}
              </button>
            </div>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--full" style={{ marginTop: 'var(--space-sm)' }}>
              <MessageCircle size={18} />
              Request Quote via WhatsApp
            </a>

            {/* Trust Signals */}
            <div className={styles.trust}>
              <div className={styles.trustItem}><Truck size={18} /> <span>Free delivery on orders over ₦500,000</span></div>
              <div className={styles.trustItem}><Shield size={18} /> <span>2-year warranty included</span></div>
              <div className={styles.trustItem}><RotateCcw size={18} /> <span>30-day return policy</span></div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>You May Also Like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <Link href={`/shop/${p.slug}`} key={p.id} className={styles.relatedCard}>
                  <div className={styles.relatedImage}>
                    <Image src={p.images[0]} alt={p.name} fill sizes="250px" style={{ objectFit: 'cover' }} />
                  </div>
                  <div className={styles.relatedInfo}>
                    <h4>{p.name}</h4>
                    <span>{formatPrice(p.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
