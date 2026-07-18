import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { Search, Leaf, Award } from 'lucide-react';
import styles from './Menu.module.css';

const Menu = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Listen to navigation state for initial category filters
  useEffect(() => {
    if (location.state && location.state.initialFilter) {
      setActiveFilter(location.state.initialFilter);
      window.scrollTo(0, 0);
    }
  }, [location.state]);

  const categories = ['All', 'Cakes', 'Pastries', 'Savories', 'Breads', 'Desserts', 'Chocolate Specials'];

  // Full Menu Item Database
  const products = {
    cakes: [
      {
        id: 'pineapple-cake',
        name: 'Fresh Pineapple Cake',
        price: 399,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEJW7MY4IYKkQZPLfwyQFPJVjtT1FtkLI9qVJr7QW7fWP7Kd1Rk6vwtkiaSShMSv30f_t4qJGDFQkyutzpUr_FLdWjJS9QWGKYe4ZKTHX3U3_cpYuSC_7OTEKXOY4DTKRQsezpDzfvK444qm03yuXDmpsCceS6zUtvB9H-ABOtwYIcgQoRLfM3WvXinzEEaaaKqPt0GUS6mtKQEcY9CIzG15sUnHTuj45uDaPfNvXNcSHEoeMJ9sHW',
        description: 'Light vanilla sponge with tropical fruit chunks.',
        category: 'Cakes',
        eggless: true
      },
      {
        id: 'strawberry-cake',
        name: 'Strawberry Cake',
        price: 399,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiswWTsXEz1GPmQvNc3-FoupugIyHzZJ49-eLvsYg3L3IQkhSdYwqxXGxa4_o5ek9Of6WMJCsx1_sp0sSDBHXfHv9_goL3B2HDS7voubebKMtB4JTLP-6oxk7vTZdt-cWr3ENpWi9Ry6rPH-W4Yo58_taE03NT7D4r0uQnICtnYbEbiVIFbqgMXIJoLgWiaUYZzcVSKM_xk9Y6s4BmxKZTeptXVPbIkjU7zabKi00i3-_WHTF6DTRb',
        description: 'Sun-ripened strawberry infusion.',
        category: 'Cakes',
        eggless: true
      },
      {
        id: 'mango-cake',
        name: 'Mango Cake',
        price: 399,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6_Hysd4DU6CvTiMQ07v1Djsylj9KzO5RR-vnlUMWLEDjLVE7i-QILimZdo9EQwasbioVxc66wZV6sjL7Qnfd2FEMFShUfCZqN97kIcZtd4W5IALUXuJ24FifcB17gfkaDpz7B_qb03r6HhZAky-H-A5reEAZhWH6C_WlvpPabfpBVkcTvorjBMWBW_a41gCBXyzIhU5HBNH8XvMK7x_-JEYPI6VIbH4p_pSUMspOsnTWUIZ0deQD0',
        description: 'Seasonal mango nectar and velvet cream.',
        category: 'Cakes',
        eggless: true
      },
      {
        id: 'caramel-cake',
        name: 'Caramel Cake',
        price: 399,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3thN1zsimSvRQ0aR3jETrOVoDiKUmUEMrhtU1SkxuQbdNih2EXMaUlsstz16ZLCVlz2a1Zbd9ayIL9dBzZaB2IoBysMA2nYRwx1s3V-zAa_-eCJ_pCOHNje0HVmAAKCdOS-Hf0yMjeXj8k8IEi6Vk8gCCUfhZpQ-QbZ4z-f0_WzIO8MC-dnaIrf6Pt2TNyHBLV9TPtpFWsOuf6GWzr89aONf2Me0Coky3dxA4YtTWzUnWH3FjxTB0',
        description: 'Burnt sugar sweetness with a buttery finish.',
        category: 'Cakes',
        eggless: true
      }
    ],
    pastries: [
      { id: 'choc-pastry', name: 'Chocolate Pastry', price: 40, description: 'Rich cocoa layers with ganache', category: 'Pastries', eggless: true },
      { id: 'butter-pastry', name: 'Butterscotch Pastry', price: 40, description: 'Crunchy bits and caramel cream', category: 'Pastries', eggless: true },
      { id: 'forest-pastry', name: 'Black Forest Pastry', price: 40, description: 'Classic cherry and cream', category: 'Pastries', eggless: true },
      { id: 'pine-pastry', name: 'Pineapple Pastry', price: 40, description: 'Light sponge with fruit chunks', category: 'Pastries', eggless: true },
      { id: 'straw-pastry', name: 'Strawberry Pastry', price: 40, description: 'Sweet berry infusion', category: 'Pastries', eggless: true },
      { id: 'mango-pastry', name: 'Mango Pastry', price: 40, description: 'Seasonal mango puree', category: 'Pastries', eggless: true },
      { id: 'velvet-pastry', name: 'Red Velvet Pastry', price: 45, description: 'Cream cheese frosting', category: 'Pastries', eggless: true },
      { id: 'truffle-pastry', name: 'Truffle Pastry', price: 95, description: 'Indulgent dark chocolate', category: 'Pastries', eggless: true }
    ],
    desserts: [
      { id: 'vanilla-pud', name: 'Vanilla Pudding', price: 35, description: 'Smooth vanilla bean custard', category: 'Desserts', eggless: true },
      { id: 'choc-pud', name: 'Chocolate Pudding', price: 35, description: 'Decadent Belgian custard', category: 'Desserts', eggless: true },
      { id: 'pine-pud', name: 'Pineapple Pudding', price: 35, description: 'Refreshing tropical infusion', category: 'Desserts', eggless: true },
      { id: 'butter-pud', name: 'Butterscotch Pudding', price: 35, description: 'Crunchy butterscotch bits', category: 'Desserts', eggless: true },
      { id: 'cream-roll', name: 'Cream Roll', price: 20, description: 'Crispy puff with sweet cream', category: 'Desserts', eggless: true }
    ],
    rasmalai: {
      id: 'rasmalai-premium',
      name: 'Signature Rasmalai Cake',
      price: 749,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQPsma1gbXE4WnS01pZNz-vajg99zb-bnx79dz2CJC9XjhmrVlOkXR_h7VR5J1x4hhRi7E5Mm92METnotKyWBYj_DOtaEtu6kxSpKefE3oaKWGDdSBOsTUwZ3WePO_-zUreyrBjfkAuRXWnfMpZTDQ-tbSDwWwFviDjuwkbkHWlPz6ZGZ3HFtssY7S1W42CmBAqoycEbL0HLeIMIh8kppgKdBXkrqyshOUZiQamjDtS6Vaj515_F6c',
      description: 'A royal fusion of traditional Indian dessert and modern confectionery. Saffron-milk soaked sponge layered with cardamom cream and chopped pistachios.',
      category: 'Cakes',
      eggless: true
    },
    breads: [
      {
        id: 'fresh-kulcha',
        name: '4 Fresh Kulcha',
        price: 40,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzI2AF76gCguF7QOhsAMS8DI-8bSlaXExSXTL0pEDmCo2qnVB8nqLlfFj-uaYQzTOD9GC0Yg837U1BuK03q-xOX3pn52tpCdrYZiPPwcphjM_kwhl5z2C83NgWRtH3w3P6S8TF9tYa9XjBsibxo5R_qIHQDpbP0HdrfcAXevjmuzxOlskonXzZ5lvM44Js86030f6fSFS9MlvB_UXuOUjo3Q7bDfkMumIvX4RkiCcR4uWGAbbZgSoN',
        description: 'Soft, freshly baked traditional Indian flatbread.',
        category: 'Breads',
        eggless: true
      },
      {
        id: 'pav-buns',
        name: '9 Pav Buns',
        price: 40,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGaLCMHCVtaR7Kkrx76mMSJqoVds27QRg96u43PJNrMx9jm31EdYOTTLrb8ZEGbAbWU3MNsp7GL5Rqi1yuKl-csTVh3gkm5JAjIQM8cZGMTfXlaRslMklkvr7Wq8frfWLN7FwApo3L24g5iygCZLEAJ99JAwnRzggvHCKl9pWcnDajMbcw4Cc7Y2u5FzRvrklCKrhA5fzCyfQThRpAr0HowEUHQombe7vJOUGjeYWV1nagPmxHKbJZ',
        description: 'Extra soft pav rolls, perfect for pav bhaji.',
        category: 'Breads',
        eggless: true
      },
      {
        id: 'burger-buns',
        name: 'Burger Bun (6 Pieces)',
        price: 40,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuAim53rwhO1_lcEO5TmTROPBeGAk3hbqqRRlvn0RF_lhIVkbxy_25B76L95jvZF1aUAUKHlhzU4Dp9EJRniuy4j8ly8moFgBlE2b03gRckC8QuCtIwSA82aElwOIth5JodNpyHKPGDrL9aGI5FpzZ0lMoywOuNBGfkWm0f0aSfMJwUwJoK3Ht9KV3UlgztQQDw1mNthfgqLCpoIrzjKT4x6C35v3TD_bu9zu4VpE8BqLIBG2yKDap',
        description: 'Freshly baked, soft burger buns.',
        category: 'Breads',
        eggless: true
      },
      {
        id: 'pizza-base',
        name: 'Pizza Base (2 Pieces)',
        price: 40,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoWZ6H3OeogyqsUXaeGAFU8T5VjL9031vUgpCkRxSi_q9Wv7ugv1Xroty4qG8pg8r97n0IFFCPfEYDnQaSEBg7AdeQxySquoNpuxn359X1p8lZLtNGFEfRJGxx2BPdbtKLQyjnwEHr__Qy5nxF2OQWQbfoVmkQotdrFN9ElB1it93LZMfk7IsTJvG7NNLJva5wmaF5lZoD1NxJQ7WCGxky_HdwZzgBVP9CWZ33kMdhP_BNKsaU7v4L',
        description: 'Bake-ready pizza crusts.',
        category: 'Breads',
        eggless: true
      }
    ],
    chocolate: [
      { id: 'choc-cake-spec', name: 'Chocolate Cake', price: 449, description: 'Classic dark chocolate cake layered with rich truffle ganache.', category: 'Chocolate Specials', eggless: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3thN1zsimSvRQ0aR3jETrOVoDiKUmUEMrhtU1SkxuQbdNih2EXMaUlsstz16ZLCVlz2a1Zbd9ayIL9dBzZaB2IoBysMA2nYRwx1s3V-zAa_-eCJ_pCOHNje0HVmAAKCdOS-Hf0yMjeXj8k8IEi6Vk8gCCUfhZpQ-QbZ4z-f0_WzIO8MC-dnaIrf6Pt2TNyHBLV9TPtpFWsOuf6GWzr89aONf2Me0Coky3dxA4YtTWzUnWH3FjxTB0' },
      { id: 'black-forest-cake-spec', name: 'Black Forest Cake', price: 449, description: 'Traditional layers of cocoa sponge, whipped cream, and cherries.', category: 'Chocolate Specials', eggless: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiswWTsXEz1GPmQvNc3-FoupugIyHzZJ49-eLvsYg3L3IQkhSdYwqxXGxa4_o5ek9Of6WMJCsx1_sp0sSDBHXfHv9_goL3B2HDS7voubebKMtB4JTLP-6oxk7vTZdt-cWr3ENpWi9Ry6rPH-W4Yo58_taE03NT7D4r0uQnICtnYbEbiVIFbqgMXIJoLgWiaUYZzcVSKM_xk9Y6s4BmxKZTeptXVPbIkjU7zabKi00i3-_WHTF6DTRb' },
      { id: 'white-forest-cake-spec', name: 'White Forest Cake', price: 449, description: 'Light white chocolate shavings over vanilla sponge and cherries.', category: 'Chocolate Specials', eggless: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEJW7MY4IYKkQZPLfwyQFPJVjtT1FtkLI9qVJr7QW7fWP7Kd1Rk6vwtkiaSShMSv30f_t4qJGDFQkyutzpUr_FLdWjJS9QWGKYe4ZKTHX3U3_cpYuSC_7OTEKXOY4DTKRQsezpDzfvK444qm03yuXDmpsCceS6zUtvB9H-ABOtwYIcgQoRLfM3WvXinzEEaaaKqPt0GUS6mtKQEcY9CIzG15sUnHTuj45uDaPfNvXNcSHEoeMJ9sHW' },
      { id: 'butter-tutti-spec', name: 'Butterscotch Tutti Frutti Cake', price: 449, description: 'Rich butterscotch sponge blended with colorful tutti frutti.', category: 'Chocolate Specials', eggless: true, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6_Hysd4DU6CvTiMQ07v1Djsylj9KzO5RR-vnlUMWLEDjLVE7i-QILimZdo9EQwasbioVxc66wZV6sjL7Qnfd2FEMFShUfCZqN97kIcZtd4W5IALUXuJ24FifcB17gfkaDpz7B_qb03r6HhZAky-H-A5reEAZhWH6C_WlvpPabfpBVkcTvorjBMWBW_a41gCBXyzIhU5HBNH8XvMK7x_-JEYPI6VIbH4p_pSUMspOsnTWUIZ0deQD0' }
    ],
    savories: [
      {
        id: 'paneer-tikka-puff-menu',
        name: 'Paneer Tikka Puff',
        price: 65,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbAM2kNdsf44lZ0_UIHNpohkkeW2-kFJ4boNLJ2O_h-H_qc5otQn5_zo9nUEi_DBmxoyh8mDRl0L5eSHsNnBsCWmT4LwpqZPeZIvR2kVEJNfjlj5iLB6ucJZWcivPQevmrLWnnABCxHQA3Wm4ASFud6EWcwtiFCyb5-084nesz9kFWal0hNky22ykHDPq8E1exDZ0tfCeP8WmlLIaUaPWAzUBZRObux-pCrsD9PckDT9vAOqqj0fFq',
        description: 'Flaky golden puff pastry stuffed with spiced paneer tikka filling.',
        category: 'Savories',
        eggless: true
      },
      {
        id: 'garden-veggie-calzone-menu',
        name: 'Garden Veggie Calzone',
        price: 85,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGmFjnDSeLblc56UGafCc4f58pRj2yUQgF-momWtJNGsKgc-5fIvF4_6n7qM0ktbzPzQZ72TrI4vgJ5OsoCB-A6TXBwUtZcmgI5f9de723_g9_Tx2rcvrtPJ21u7nJf0bZtHqL5HSukWcbpDS434xhw42WrmI-PnUXas32OEbhSurtx0vNN6Gg0TkjFnb6tdgFArqDBqpT-UJK2pwDROWXsCbexqv7Qk_R-H6urpk_AkTOVlvIdRyk',
        description: 'Baked crescent bread pocket stuffed with vegetables and melted cheese.',
        category: 'Savories',
        eggless: true
      },
      {
        id: 'corn-cheese-bites-menu',
        name: 'Corn & Cheese Bites',
        price: 75,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb2mIw_-UhRGyndFKWbcWm7qULBO90vZGq3YqeD80PcbdgjO8m-W7JMXZF-ioZp_1i6QyxCfOsS54cMFaZHXgX6YCeTt-cJYhA1kNKwq0ihqT3dI0Sm_LZ00qQniA64swC4-GoDKoYKqEqMmz8useToayCFrAedDajg1Oxund57uThLaPrHkCun9Wxw3fHKo_nmat4Otz5aS78a4JULplwUnTrMkcA9dNCbviCCnfw0xmYsN4togzi',
        description: 'Baked bite-sized pastry loaded with sweet corn and creamy mozzarella.',
        category: 'Savories',
        eggless: true
      }
    ],
    treats: [
      {
        id: 'baby-doll-pineapple-cake',
        name: 'Baby Doll Pineapple Cake',
        price: 399,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7f2bz8_IRBxkZudsfLMTi4iBRwqWH5GD3Ax4bYpxwyvLe0abyZvl3aUOz_yzT99UqxfCvUo5g-Tk6t5dAxqVvEtR3AgiX1Ln88wsrcdRcn1mihhMs-UnTBf6tMCDORaeT2dtDReQve3wXKJRDKvljxv20bAhyWWQ2fxbZ4mbTTaBQlO26eXg4v8jDhfG7KflswTPigfWnF70Ii1lrWlT-oPeowegDl2Dp7JbHLAfTbUE6dL95k_nS',
        description: 'A whimsical design for the little ones, featuring our signature pineapple flavor.',
        category: 'Desserts',
        eggless: true
      },
      {
        id: 'artisan-doughnut',
        name: 'Artisan Doughnut',
        price: 65,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3thN1zsimSvRQ0aR3jETrOVoDiKUmUEMrhtU1SkxuQbdNih2EXMaUlsstz16ZLCVlz2a1Zbd9ayIL9dBzZaB2IoBysMA2nYRwx1s3V-zAa_-eCJ_pCOHNje0HVmAAKCdOS-Hf0yMjeXj8k8IEi6Vk8gCCUfhZpQ-QbZ4z-f0_WzIO8MC-dnaIrf6Pt2TNyHBLV9TPtpFWsOuf6GWzr89aONf2Me0Coky3dxA4YtTWzUnWH3FjxTB0',
        description: 'Freshly glazed, soft, and perfectly sweet. Available in multiple glazes.',
        category: 'Desserts',
        eggless: true
      }
    ]
  };

  const matchesSearch = (name, desc = '') => {
    const q = searchTerm.toLowerCase();
    return name.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
  };

  // Sections toggle helper
  const showSection = (secName) => {
    if (activeFilter === 'All') return true;
    return activeFilter === secName;
  };

  return (
    <div className={styles.menuPage}>
      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.certBadge}>
            <Award size={16} />
            <span>100% Eggless Certified</span>
          </div>
          <h1 className={styles.title}>Full Menu</h1>
          <p className={styles.desc}>
            Gulati Baker's and Confectioners: Crafting artisanal sweetness with precision and warmth since 1994.
          </p>
        </div>
      </section>

      {/* Toolbar: Filters and Search */}
      <div className={styles.toolbarSticky}>
        <div className={styles.toolbarContainer}>
          <div className={styles.filterPills}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={activeFilter === cat ? `${styles.pill} ${styles.pillActive}` : styles.pill}
                onClick={() => { setActiveFilter(cat); setSearchTerm(''); }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.searchBox}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search sweets or savories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>
      </div>

      <div className={styles.menuContainer}>
        {/* Category: Classic Cakes */}
        {showSection('Cakes') && (
          <section className={styles.menuSection} id="classic-cakes">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionHeading}>Classic Cakes</h2>
              <p className={styles.sectionSub}>Our timeless recipes, perfected over generations.</p>
            </div>
            <div className={styles.cakesGrid}>
              {products.cakes
                .filter(c => matchesSearch(c.name, c.description))
                .map(cake => (
                  <ProductCard key={cake.id} product={cake} />
                ))}
            </div>
          </section>
        )}

        {/* Category: Delectable Pastries & Puddings */}
        {(showSection('Pastries') || showSection('Desserts')) && (
          <section className={styles.menuSection} id="pastries-puddings">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionHeading}>Pastries &amp; Custards</h2>
              <p className={styles.sectionSub}>Bite-sized slices of creamy happiness.</p>
            </div>
            <div className={styles.leaderListGrid}>
              {[
                ...(showSection('Pastries') ? products.pastries : []),
                ...(showSection('Desserts') ? products.desserts : [])
              ]
                .filter(p => matchesSearch(p.name, p.description))
                .map(item => (
                  <div key={item.id} className={styles.leaderItem}>
                    <div className={styles.leaderTopRow}>
                      <span className={styles.leaderName}>{item.name}</span>
                      <div className={styles.dottedLeader}></div>
                      <span className={styles.leaderPrice}>₹{item.price}.00</span>
                    </div>
                    <div className={styles.leaderBottomRow}>
                      <span className={styles.leaderDesc}>{item.description}</span>
                      <span className={styles.leaderLabel}>/ Single Piece</span>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Category: Premium Collections (Featured) */}
        {showSection('Cakes') && matchesSearch(products.rasmalai.name, products.rasmalai.description) && (
          <section className={styles.premiumBanner}>
            <div className={styles.premiumGrid}>
              <div className={styles.premiumInfo}>
                <div className={styles.premiumBadges}>
                  <span className={styles.sigTag}>CHEF'S SIGNATURE</span>
                  <span className={styles.eggBadge}>100% EGGLESS</span>
                </div>
                <h2 className={styles.premiumTitle}>{products.rasmalai.name}</h2>
                <p className={styles.premiumDesc}>{products.rasmalai.description}</p>
                <div className={styles.premiumPriceRow}>
                  <span className={styles.premiumSize}>500 Grams</span>
                  <span className={styles.premiumPrice}>₹{products.rasmalai.price}.00</span>
                </div>
              </div>
              <div className={styles.premiumImgContainer}>
                <img src={products.rasmalai.image} alt="Rasmalai Cake" />
              </div>
            </div>
          </section>
        )}

        {/* Category: Breads & Savories */}
        {(showSection('Breads') || showSection('Savories')) && (
          <section className={styles.menuSection} id="breads-savories">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionHeading}>Breads &amp; Savories</h2>
              <p className={styles.sectionSub}>Soft essentials and crispy bites baked fresh every morning.</p>
            </div>
            <div className={styles.essentialsGrid}>
              {[
                ...(showSection('Breads') ? products.breads : []),
                ...(showSection('Savories') ? products.savories : [])
              ]
                .filter(p => matchesSearch(p.name, p.description))
                .map(item => (
                  <div key={item.id} className={styles.essentialCard}>
                    <div className={styles.essentialImgWrapper}>
                      <img src={item.image} alt={item.name} />
                      <div className={styles.essentialBadge}>EGGLESS</div>
                    </div>
                    <div className={styles.essentialBody}>
                      <h4 className={styles.essentialName}>{item.name}</h4>
                      <p className={styles.essentialDesc}>{item.description}</p>
                      <div className={styles.essentialFooterOnly}>
                        <span className={styles.essentialPrice}>₹{item.price}.00</span>
                        <span className={styles.essentialSize}>
                          / {item.category === 'Breads' ? 'Pack' : 'Single Piece'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Category: Chocolate Lovers (Dark Cocoa Block) */}
        {showSection('Chocolate Specials') && (
          <section className={styles.chocolateBlock}>
            <div className={styles.chocolateGrid}>
              <div className={styles.chocolateCover}>
                <h2 className={styles.chocolateCoverHeading}>Dark &amp; Cocoa</h2>
                <p className={styles.chocolateCoverText}>
                  For those who find beauty in the rich, deep notes of premium cocoa. Every chocolate creation is balanced for perfect indulgence.
                </p>
                <div className={styles.chocolateCoverBadge}>
                  <Leaf size={14} className={styles.leafIcon} />
                  <span>PURELY EGGLESS</span>
                </div>
              </div>
              <div className={styles.chocolateList}>
                {products.chocolate
                  .filter(c => matchesSearch(c.name, c.description))
                  .map(item => (
                    <div key={item.id} className={styles.chocolateItemStatic}>
                      <div className={styles.chocDetails}>
                        <h4 className={styles.chocName}>{item.name}</h4>
                        <span className={styles.chocSize}>500 Grams</span>
                      </div>
                      <span className={styles.chocPrice}>₹{item.price}.00</span>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* Category: Treats & Whimsy */}
        {showSection('Desserts') && (
          <section className={styles.menuSection} id="treats-whimsy">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionHeading}>Treats &amp; Whimsy</h2>
              <p className={styles.sectionSub}>Playful confections and soft glazed treats.</p>
            </div>
            <div className={styles.whimsyGrid}>
              {products.treats
                .filter(t => matchesSearch(t.name, t.description))
                .map(item => (
                  <div key={item.id} className={styles.whimsyCard}>
                    <div className={styles.whimsyContent}>
                      <h4 className={styles.whimsyName}>{item.name}</h4>
                      <p className={styles.whimsyDesc}>{item.description}</p>
                      <div className={styles.whimsyFooter}>
                        <span className={styles.whimsySize}>
                          {item.id === 'artisan-doughnut' ? 'Single Piece' : '500 Grams'}
                        </span>
                        <div className={styles.whimsyPriceRow}>
                          <span className={styles.whimsyPrice}>₹{item.price}.00</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Menu;
