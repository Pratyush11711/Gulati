import React from 'react';
import { NavLink } from 'react-router-dom';
import { Globe, Share2, CheckCircle2 } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <h3 className={styles.brandTitle}>Gulati Baker's</h3>
            <p className={styles.brandText}>
              Crafting memories through artisanal, 100% eggless confectionery since 1994. Quality you can trust, sweetness you will love.
            </p>
          </div>

          {/* Links Grid */}
          <div className={styles.linksSubgrid}>
            <div className={styles.linksCol}>
              <h4 className={styles.columnTitle}>Company</h4>
              <ul className={styles.linksList}>
                <li><a href="#" className={styles.footerLink}>Our Story</a></li>
                <li><a href="#" className={styles.footerLink}>Ingredients</a></li>
                <li><a href="#" className={styles.footerLink}>Press</a></li>
              </ul>
            </div>
            <div className={styles.linksCol}>
              <h4 className={styles.columnTitle}>Support</h4>
              <ul className={styles.linksList}>
                <li><NavLink to="/locations" className={styles.footerLink}>Locations</NavLink></li>
                <li><a href="#" className={styles.footerLink}>Privacy Policy</a></li>
                <li><a href="#" className={styles.footerLink}>Terms</a></li>
              </ul>
            </div>
          </div>

          {/* Connect Details */}
          <div className={styles.connectCol}>
            <h4 className={styles.columnTitle}>Connect</h4>
            <div className={styles.socialRow}>
              <a href="#" className={styles.socialLink} aria-label="Website">
                <Globe size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Share">
                <Share2 size={18} />
              </a>
            </div>
            <div className={styles.certBadge}>
              <CheckCircle2 size={18} className={styles.certIcon} />
              <span>100% Eggless Certified</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className={styles.bottomRow}>
          <p>© {new Date().getFullYear()} Gulati Baker's and Confectioners. All rights reserved.</p>
          <p className={styles.bottomRight}>Handcrafted with precision in India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
