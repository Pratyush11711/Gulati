import React from 'react';
import { Leaf } from 'lucide-react';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      {/* Image container */}
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} className={styles.image} />
        {product.eggless && (
          <div className={styles.egglessBadge}>
            <Leaf size={10} className={styles.leafIcon} />
            <span>100% EGGLESS</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>
        {product.description && (
          <p className={styles.description}>{product.description}</p>
        )}

        {/* Footer row: focused only on price */}
        <div className={styles.footerRow}>
          <div className={styles.priceContainer}>
            <span className={styles.price}>₹{product.price}.00</span>
            <span className={styles.sizeText}>/ 500 Grams</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
