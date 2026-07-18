import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          {/* Logo */}
          <NavLink to="/" className={styles.logoLink} onClick={closeMobileMenu}>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyPOLH3uomQJwnPg0LpTx1bYuIAjUGvAkdIX1yGrSjIEeRy8AtogslNXkHmBWNJ3zR5e3z0JZExjrCGhEJOHtV1VtNPAPf5ib5elUw86AeasEihfqVLDq2b2mYnIaWHhHrn6SB__TFcKsGaPSi7-C89VCKvm8f_NhS-VuNsRN48LhAgo18Mb64YQbs_VsV7PFHuMaSeJuuhP7owTW4kcdrCsJQ-gsdmn0DfqFphTpOEn8TCa2FPSTcY7FiN8eBNEzgVw" 
              alt="Gulati Baker's" 
              className={styles.logo}
            />
          </NavLink>

          {/* Desktop Nav Links */}
          <div className={styles.desktopNav}>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            >
              Home
            </NavLink>
            <NavLink 
              to="/menu" 
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            >
              Menu
            </NavLink>
            <NavLink 
              to="/locations" 
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            >
              Locations
            </NavLink>
          </div>

          {/* Right Controls (Order Now + Mobile Menu Toggle) */}
          <div className={styles.controls}>
            {/* Swiggy Order Now CTA */}
            <a 
              href="https://www.swiggy.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.ctaButton}
            >
              Order Now
            </a>

            {/* Mobile Menu Toggle */}
            <button className={styles.menuToggle} onClick={toggleMobileMenu} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          <div className={styles.mobileLinks}>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.activeMobileLink}` : styles.mobileLink}
              onClick={closeMobileMenu}
            >
              Home
            </NavLink>
            <NavLink 
              to="/menu" 
              className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.activeMobileLink}` : styles.mobileLink}
              onClick={closeMobileMenu}
            >
              Menu
            </NavLink>
            <NavLink 
              to="/locations" 
              className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.activeMobileLink}` : styles.mobileLink}
              onClick={closeMobileMenu}
            >
              Locations
            </NavLink>
            
            {/* Swiggy Order Now Mobile Drawer CTA */}
            <a 
              href="https://www.swiggy.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.mobileCta}
              onClick={closeMobileMenu}
            >
              Order Now
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
