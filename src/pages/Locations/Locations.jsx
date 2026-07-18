import React, { useState } from 'react';
import { MapPin, Clock, HelpCircle, Phone, Mail, Compass, ShieldCheck, Plus, Minus, Truck } from 'lucide-react';
import styles from './Locations.module.css';

const Locations = () => {
  const [zoomScale, setZoomScale] = useState(1);

  const handleZoomIn = () => {
    setZoomScale(prev => Math.min(prev + 0.15, 1.6));
  };

  const handleZoomOut = () => {
    setZoomScale(prev => Math.max(prev - 0.15, 0.85));
  };

  return (
    <div className={styles.locationsPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroInfo}>
              <span className={styles.presenceLabel}>Our Presence</span>
              <h1 className={styles.heroTitle}>Visit Our Bakery</h1>
              <p className={styles.heroDesc}>
                Experience the aroma of freshly baked artisanal delights. From our heart to your home, we invite you to explore the craftsmanship behind every bite at our flagship location.
              </p>
              <div className={styles.heroButtons}>
                <a href="#find-us" className={styles.btnPrimary}>
                  <Compass size={18} />
                  <span>Get Directions</span>
                </a>
                <a href="tel:09616526131" className={styles.btnSecondary}>
                  <Phone size={18} />
                  <span>Call Us Now</span>
                </a>
              </div>
            </div>

            <div className={styles.heroImgWrapper}>
              <div className={styles.storefrontImgCard}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZIwY6hroc3SHzUSrQPoGf2MKP7NFTDFqWTfGp4e69_OQFMIHnzpaDH1QylpNjmKGDFV3ERarTVmxfFBGYPmD6DAlhZhMEI39HWkWCU4Dx_K9qny1JK9OziGCHgw-KxgfU1beKn6zVVUbEezjn-TbsLpJObGzloQzoHtFxcijYv_oB6Jk_fHbzQtTmdFvas02TOPUflNompOksNupSRgRRU4OhCDIh65uN1hbttw4l94QnsCu5AS7VV34FJcPvJiDVyQ" 
                  alt="Gulati Baker's Frontage" 
                  className={styles.storefrontImg}
                />
              </div>
              <div className={styles.quoteCard}>
                <p className={styles.quoteText}>"The heart of Shahjahanpur's sweet tradition."</p>
                <p className={styles.quoteAuthor}>Handcrafting happiness since generations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Contact Info Section */}
      <section className={styles.bentoSection}>
        <div className={styles.container}>
          <div className={styles.bentoGrid}>
            {/* Address Card */}
            <div className={styles.bentoCard}>
              <div className={`${styles.iconContainer} ${styles.addrIcon}`}>
                <MapPin size={24} />
              </div>
              <h3 className={styles.cardHeading}>Our Address</h3>
              <p className={styles.cardDetail}>
                Sadar Bazar, Shahjahanpur,<br />
                Uttar Pradesh 242001
              </p>
              <span className={styles.branchLabel}>Main Branch</span>
            </div>

            {/* Hours Card */}
            <div className={styles.bentoCard}>
              <div className={`${styles.iconContainer} ${styles.hoursIcon}`}>
                <Clock size={24} />
              </div>
              <h3 className={styles.cardHeading}>Baking Hours</h3>
              <div className={styles.hoursList}>
                <div className={styles.hoursRow}>
                  <span>Mon - Sun</span>
                  <span className={styles.boldLabel}>9 AM - 10 PM</span>
                </div>
              </div>
              <p className={styles.hoursNotice}>Open on public holidays. Fresh batches ready at 10 AM daily.</p>
            </div>

            {/* Support Card */}
            <div className={styles.bentoCard}>
              <div className={`${styles.iconContainer} ${styles.helpIcon}`}>
                <HelpCircle size={24} />
              </div>
              <h3 className={styles.cardHeading}>Get in Touch</h3>
              <div className={styles.contactList}>
                <a href="tel:09616526131" className={styles.contactLink}>
                  <Phone size={18} className={styles.contactIcon} />
                  <span>096165 26131</span>
                </a>
                <a href="mailto:hello@gulatibakers.com" className={styles.contactLink}>
                  <Mail size={18} className={styles.contactIcon} />
                  <span>hello@gulatibakers.com</span>
                </a>
              </div>
              <div className={styles.bentoEgglessBadge}>
                <ShieldCheck size={14} />
                <span>100% Eggless</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Find Us Interactive Map */}
      <section className={styles.mapSection} id="find-us">
        <div className={styles.container}>
          <div className={styles.mapHeadingSection}>
            <h2 className={styles.mapTitle}>Find Us</h2>
            <div className={styles.mapUnderline}></div>
          </div>

          <div className={styles.mapWrapper}>
            <div className={styles.mapCanvas}>
              {/* Map background image with scale zoom transform */}
              <div 
                className={styles.mapImage} 
                style={{ 
                  backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGvSajSMIiCQcaeAWZnwQLiqe76lXPa_HLYpklWcG5oO3ayaoNjX14LmrSZlidRTr6xCL6kRRbFUnnn62_pMTYNYpZjxNqJLiFBLRE14yaWgOzM1Cb-3xu_3OaNwtxdKwqasBBp_fRTvEgdoayeaDasNu3SFEKdckTnyzDtm_zZIOFDphC3VIyn33qwkImlUZ3R9Z1BEVQrGyGxjMUmQL1bInsrI52iQx75K0jTMqwW4HRpnJQTKdV')",
                  transform: `scale(${zoomScale})`
                }}
              ></div>

              {/* Gradient cover overlays */}
              <div className={styles.mapGradient}></div>

              {/* Pin UI (Static centered over canvas) */}
              <div className={styles.pinWrapper}>
                <div className={styles.pinBanner}>
                  <span className={styles.pinText}>Gulati Baker's &amp; Confectioners</span>
                  <div className={styles.pinArrow}></div>
                </div>
                <div className={styles.pinCircle}>
                  <MapPin size={22} className={styles.pinIcon} />
                </div>
                <div className={styles.pinShadow}></div>
              </div>

              {/* Map Controls */}
              <div className={styles.mapControls}>
                <button 
                  onClick={handleZoomIn} 
                  className={styles.controlBtn}
                  aria-label="Zoom in"
                >
                  <Plus size={20} />
                </button>
                <button 
                  onClick={handleZoomOut} 
                  className={styles.controlBtn}
                  aria-label="Zoom out"
                >
                  <Minus size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Map Footer Box */}
          <div className={styles.mapFooter}>
            <div className={styles.directionsDetail}>
              <h3 className={styles.footerHeading}>Getting Here</h3>
              <p className={styles.footerText}>
                Located in the bustling Sadar Bazar, we are easily accessible from all parts of Shahjahanpur. Free parking is available for our patrons right in front of the bakery.
              </p>
            </div>
            
            <div className={styles.deliveryPromo}>
              <div className={styles.promoRow}>
                <Truck size={28} className={styles.truckIcon} />
                <div>
                  <h4 className={styles.promoTitle}>Delivery Service</h4>
                  <p className={styles.promoDesc}>
                    We also deliver our fresh cakes and snacks across Shahjahanpur. Call us to place your order.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
