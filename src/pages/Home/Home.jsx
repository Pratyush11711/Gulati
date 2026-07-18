import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Palette, Award, Utensils, Star, Leaf } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  const navigate = useNavigate();

  const handleCollectionClick = (category) => {
    navigate('/menu', { state: { initialFilter: category } });
  };

  const signatureCakes = [
    {
      id: 'fresh-pineapple-sig',
      name: 'Fresh Pineapple Cake',
      price: 599,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7f2bz8_IRBxkZudsfLMTi4iBRwqWH5GD3Ax4bYpxwyvLe0abyZvl3aUOz_yzT99UqxfCvUo5g-Tk6t5dAxqVvEtR3AgiX1Ln88wsrcdRcn1mihhMs-UnTBf6tMCDORaeT2dtDReQve3wXKJRDKvljxv20bAhyWWQ2fxbZ4mbTTaBQlO26eXg4v8jDhfG7KflswTPigfWnF70Ii1lrWlT-oPeowegDl2Dp7JbHLAfTbUE6dL95k_nS',
      description: 'Classic moist sponge layered with juicy pineapple chunks and light whipped cream.',
      category: 'Cakes',
      eggless: true
    },
    {
      id: 'strawberry-bliss-sig',
      name: 'Strawberry Bliss',
      price: 749,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzasG_5V98AZaZN02Hqge94zkske7NGwySU_nbV-3acBdsNjDne9lq9sjTtO2C0-wEOQ65s5yGPMniXHnw2V6RHVIPgpd2WTLtSrKeqHRr-BZBZYwSWBLqfd0pwSGho-yiGhntl2hJ0-LmktTECw--_xzzSU5Z9sf3Tf3E4g3T6iC6KXpjYkA0wwRgr96FnE97dBabZGJa7w8YZ8HDg_nlz5Hq73tywTkYVIT0tkhgNyT-7UfZA9Bi',
      description: 'Seasonal fresh strawberry compote folded into light, fluffy chiffon layers.',
      category: 'Cakes',
      eggless: true
    },
    {
      id: 'rasmalai-fusion-sig',
      name: 'Royal Rasmalai Fusion',
      price: 899,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnOaUDz8LBXKf_GokqFJSAMVisIyDJBMU0Isu32aQM0GlGEvrjDqgliMbMEJDB-DokhJ8y-X7EinjwPCoJbY4laoJpQMD_eUwwFFqrofRCQ0_f92QuetU7oQ7ZiQZO9n8pCpf_1NyF6QquqMp1YjSKS0WS8OAbPVzciHBowwSWSv7_yrncnhH6w6TDsoS0eu2DiVTSVX81h-p-j6ohyxLh9wpx7tFUvlRt10cNxK-qcnl27_-5Y6OC',
      description: 'Indulgent fusion of traditional rasmalai and modern cream cake for special celebrations.',
      category: 'Cakes',
      eggless: true
    }
  ];

  const savoryItems = [
    {
      id: 'paneer-tikka-puff',
      name: 'Paneer Tikka Puff',
      price: 65,
      description: 'Flaky golden puff pastry stuffed with spiced paneer tikka filling.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbAM2kNdsf44lZ0_UIHNpohkkeW2-kFJ4boNLJ2O_h-H_qc5otQn5_zo9nUEi_DBmxoyh8mDRl0L5eSHsNnBsCWmT4LwpqZPeZIvR2kVEJNfjlj5iLB6ucJZWcivPQevmrLWnnABCxHQA3Wm4ASFud6EWcwtiFCyb5-084nesz9kFWal0hNky22ykHDPq8E1exDZ0tfCeP8WmlLIaUaPWAzUBZRObux-pCrsD9PckDT9vAOqqj0fFq',
      category: 'Savories',
      eggless: true
    },
    {
      id: 'garden-veggie-calzone',
      name: 'Garden Veggie Calzone',
      price: 85,
      description: 'Baked crescent bread pocket stuffed with vegetables and melted cheese.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGmFjnDSeLblc56UGafCc4f58pRj2yUQgF-momWtJNGsKgc-5fIvF4_6n7qM0ktbzPzQZ72TrI4vgJ5OsoCB-A6TXBwUtZcmgI5f9de723_g9_Tx2rcvrtPJ21u7nJf0bZtHqL5HSukWcbpDS434xhw42WrmI-PnUXas32OEbhSurtx0vNN6Gg0TkjFnb6tdgFArqDBqpT-UJK2pwDROWXsCbexqv7Qk_R-H6urpk_AkTOVlvIdRyk',
      category: 'Savories',
      eggless: true
    },
    {
      id: 'corn-cheese-bites',
      name: 'Corn & Cheese Bites',
      price: 75,
      description: 'Baked bite-sized pastry loaded with sweet corn and creamy mozzarella.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCb2mIw_-UhRGyndFKWbcWm7qULBO90vZGq3YqeD80PcbdgjO8m-W7JMXZF-ioZp_1i6QyxCfOsS54cMFaZHXgX6YCeTt-cJYhA1kNKwq0ihqT3dI0Sm_LZ00qQniA64swC4-GoDKoYKqEqMmz8useToayCFrAedDajg1Oxund57uThLaPrHkCun9Wxw3fHKo_nmat4Otz5aS78a4JULplwUnTrMkcA9dNCbviCCnfw0xmYsN4togzi',
      category: 'Savories',
      eggless: true
    }
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.egglessTag}>100% EGGLESS CERTIFIED</span>
          <h1 className={styles.heroTitle}>
            Freshly Baked, <br />100% Eggless Delights
          </h1>
          <p className={styles.heroDesc}>
            Experience the artisanal magic of Gulati Baker's. Every confection is crafted with premium ingredients and a passion for pure vegetarian indulgence.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.btnPrimary} onClick={() => navigate('/menu')}>
              EXPLORE MENU
            </button>
            <button className={styles.btnSecondary} onClick={() => navigate('/locations')}>
              FIND US
            </button>
          </div>
        </div>
      </section>

      {/* Menu Categories Collections */}
      <section className={styles.collections}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Curated Collections</h2>
          <p className={styles.sectionDesc}>
            Browse our wide range of freshly baked vegetarian delights, from classic breads to decadent celebration cakes.
          </p>
          <div className={styles.collectionsGrid}>
            <div className={`${styles.collectionCard} ${styles.colCake}`} onClick={() => handleCollectionClick('Cakes')}>
              <div className={styles.collectionImgWrapper}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1s1WblnE1-SwImoIyKKKVaMbIomId00mux2DqJqQ3zUb1Hae-4YOc2o4P-9NqTm1630wxqGlfSb5LevOwj4uadwrNNpVhsIrcmoPcIwuhmDr4yHARyRUJF62H9Rd_ne0w2b4NhGiXM6aEdLMk_ZDlEbBsb3InPMn-NfKxbZ1-N12QoJrzSLmc91Y7Bg_THn0JhaGXcIXJj3DGlglShj5WjoZas_lqiF8fwbmU0miDpfXBh4eXKoCF" alt="Cakes" />
              </div>
              <span className={styles.collectionLabel}>Cakes</span>
            </div>

            <div className={`${styles.collectionCard} ${styles.colPastry}`} onClick={() => handleCollectionClick('Pastries')}>
              <div className={styles.collectionImgWrapper}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQc7x4kMO-1b472xaXq0HBP9yyb3fz1WRvgeTsLXLwFT9BQnX4vi_ClFGencbjhWaWPwyD8OekpaVz0JGRg3z732biQ104qASI6E7E_w74_bi74xqrsQzoSjpCs8UgCfl8LEjOx4t293xehtaqRxxjv2nSNr-cwXu4p6XqYrpLZSVJjBhrPzxtEQtpr53xqppNzzyDORm5n44xSdL711Epx0A7T1GCLR-NbxwiNT0Hm9tE-Yb0Ijmc" alt="Pastries" />
              </div>
              <span className={styles.collectionLabel}>Pastries</span>
            </div>

            <div className={`${styles.collectionCard} ${styles.colSavory}`} onClick={() => handleCollectionClick('Savories')}>
              <div className={styles.collectionImgWrapper}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb2mIw_-UhRGyndFKWbcWm7qULBO90vZGq3YqeD80PcbdgjO8m-W7JMXZF-ioZp_1i6QyxCfOsS54cMFaZHXgX6YCeTt-cJYhA1kNKwq0ihqT3dI0Sm_LZ00qQniA64swC4-GoDKoYKqEqMmz8useToayCFrAedDajg1Oxund57uThLaPrHkCun9Wxw3fHKo_nmat4Otz5aS78a4JULplwUnTrMkcA9dNCbviCCnfw0xmYsN4togzi" alt="Savories" />
              </div>
              <span className={styles.collectionLabel}>Savories</span>
            </div>

            <div className={`${styles.collectionCard} ${styles.colBread}`} onClick={() => handleCollectionClick('Breads')}>
              <div className={styles.collectionImgWrapper}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD28GTxm1ebhPGNRisnvUnj71vN6uCR8B5MMLw0GH70Z-VXLd_TbUwe5JpIpKtk52tpbWPq5HIyOkBpCMmFO4S2j_C4Nhoz2vQlCApdQawpmEutVGD7LFgfAAL0w53b7ZxFUhdToI3Wviy4BHCV3ejjxzL70gvZ2N1eXILM50luX7QO3rqrH7cCR04CKT7jl84pH0kO1yoQFi2Wtg4zkuHYfd7saAHjCRzxF51QxUG6wb3U9DdGCa7R" alt="Breads" />
              </div>
              <span className={styles.collectionLabel}>Breads</span>
            </div>

            <div className={`${styles.collectionCard} ${styles.colDessert}`} onClick={() => handleCollectionClick('Desserts')}>
              <div className={styles.collectionImgWrapper}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyuAnnmrkWgQWet2cAGgDJEFHtTYVDLEMeD8sgZE60bf3v_ApsVV8dQEp8mtzA7aO_cLO4lJ2h5rl2DCqaSr1PE8FtfkToBgupBmn6NAPmK928Xpl5ySbLnnpGizdJvEbA1_hjf9ikDN_5p4ak7HURkHLDolHCkGiDoNnGwrCsEIBElVqR0pPIOyCND9xzMIFgGkbHMafP24foq6qET-qtAXHqevE45whZWuphHv9GjWpSumsfQnCP" alt="Desserts" />
              </div>
              <span className={styles.collectionLabel}>Desserts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Masterpieces */}
      <section className={styles.signature}>
        <div className={styles.container}>
          <div className={styles.sigHeader}>
            <div>
              <span className={styles.sigSubtitle}>Our Masterpieces</span>
              <h2 className={styles.sectionTitle}>Signature Cakes</h2>
            </div>
            <button className={styles.exploreLink} onClick={() => handleCollectionClick('Cakes')}>
              Explore all cakes
            </button>
          </div>

          <div className={styles.cakesGrid}>
            {signatureCakes.map((cake) => (
              <div key={cake.id} className={styles.sigCard}>
                <div className={styles.sigImgWrapper}>
                  <img src={cake.image} alt={cake.name} />
                  <div className={styles.sigEgglessBadge}>
                    <Leaf size={10} className={styles.leafIcon} />
                    <span>100% EGGLESS</span>
                  </div>
                </div>
                <div className={styles.sigContent}>
                  <h3 className={styles.sigTitle}>{cake.name}</h3>
                  <p className={styles.sigDesc}>{cake.description}</p>
                  <div className={styles.sigFooterOnly}>
                    <span className={styles.sigPrice}>₹{cake.price}.00</span>
                    <span className={styles.sigSize}>/ 500 Grams</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section className={styles.promise}>
        <div className={styles.container}>
          <h2 className={styles.promiseTitle}>The Gulati Promise</h2>
          <div className={styles.promiseGrid}>
            <div className={styles.promiseItem}>
              <div className={styles.promiseIconWrapper}>
                <Clock size={36} />
              </div>
              <h3>On-time Delivery</h3>
              <p>Precision in every delivery slot.</p>
            </div>
            <div className={styles.promiseItem}>
              <div className={styles.promiseIconWrapper}>
                <Palette size={36} />
              </div>
              <h3>500+ Designs</h3>
              <p>Endless possibilities for your cake.</p>
            </div>
            <div className={styles.promiseItem}>
              <div className={styles.promiseIconWrapper}>
                <Award size={36} />
              </div>
              <h3>Quality Ingredients</h3>
              <p>Only the finest artisanal sourcing.</p>
            </div>
            <div className={styles.promiseItem}>
              <div className={styles.promiseIconWrapper}>
                <Utensils size={36} />
              </div>
              <h3>Freshly Baked</h3>
              <p>Baked from scratch every single day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Savory Corner */}
      <section className={styles.savory}>
        <div className={styles.container}>
          <div className={styles.savoryGrid}>
            <div className={styles.savoryImages}>
              <div className={styles.savoryImagesCol}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbAM2kNdsf44lZ0_UIHNpohkkeW2-kFJ4boNLJ2O_h-H_qc5otQn5_zo9nUEi_DBmxoyh8mDRl0L5eSHsNnBsCWmT4LwpqZPeZIvR2kVEJNfjlj5iLB6ucJZWcivPQevmrLWnnABCxHQA3Wm4ASFud6EWcwtiFCyb5-084nesz9kFWal0hNky22ykHDPq8E1exDZ0tfCeP8WmlLIaUaPWAzUBZRObux-pCrsD9PckDT9vAOqqj0fFq" 
                  alt="Paneer Tikka Puff" 
                  className={styles.savoryImg1}
                />
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGmFjnDSeLblc56UGafCc4f58pRj2yUQgF-momWtJNGsKgc-5fIvF4_6n7qM0ktbzPzQZ72TrI4vgJ5OsoCB-A6TXBwUtZcmgI5f9de723_g9_Tx2rcvrtPJ21u7nJf0bZtHqL5HSukWcbpDS434xhw42WrmI-PnUXas32OEbhSurtx0vNN6Gg0TkjFnb6tdgFArqDBqpT-UJK2pwDROWXsCbexqv7Qk_R-H6urpk_AkTOVlvIdRyk" 
                  alt="Garden Veggie Calzone" 
                  className={styles.savoryImg2}
                />
              </div>
              <div className={styles.savoryBgBlur}></div>
            </div>
            
            <div className={styles.savoryInfo}>
              <span className={styles.savorySubtitle}>Something Savory</span>
              <h2 className={styles.savoryHeading}>The Savory Corner</h2>
              
              <div className={styles.savoryMenuList}>
                {savoryItems.map((item) => (
                  <div key={item.id} className={styles.savoryItem}>
                    <div className={styles.savoryTitleRow}>
                      <span className={styles.savoryItemName}>{item.name}</span>
                      <div className={styles.dottedLeader}></div>
                      <span className={styles.savoryItemPrice}>₹{item.price}</span>
                    </div>
                    <p className={styles.savoryItemDesc}>{item.description}</p>
                  </div>
                ))}
              </div>

              <button className={styles.viewSavoryBtn} onClick={() => handleCollectionClick('Savories')}>
                VIEW FULL SAVORY MENU
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Love Testimonials (Red background) */}
      <section className={styles.testimonials}>
        <div className={styles.testimonialsBlur}></div>
        <div className={styles.container}>
          <h2 className={styles.testimonialsTitle}>Stories from Our Tables</h2>
          
          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className={styles.quote}>
                "The Pineapple cake was incredibly light and fresh. I couldn't believe it was eggless! It's our new go-to for every family birthday."
              </p>
              <div className={styles.user}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAThRh_WxCy3VVeuXuYTQ0BFal3OPhTi7lij9iX-bmqS19w-64lcdqv-Rp49zkcaTAZtb1zaGoKM8vR5bmpCfdPSaJY70-Gf637DjBc1fsh-9E-bKA0QCm0StFl0Xmt7bOHV5k6OlvOuMfg_MLpnhnT45C7LUAmxloXvQr-9JFbD1CIDEZkzrZHUtMU7u-eT5DT6yfmDgHEaqVXM3HqpAHwlNeFLT_A4gdOXxWjQgZCyilTOVuREb1" 
                  alt="Ananya Sharma" 
                  className={styles.avatar}
                />
                <div>
                  <h4 className={styles.username}>Ananya Sharma</h4>
                  <span className={styles.userRole}>Verified Customer</span>
                </div>
              </div>
            </div>

            <div className={`${styles.testimonialCard} ${styles.testimonialCardFeatured}`}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className={styles.quote}>
                "Gulati's Rasmalai Fusion cake is a masterpiece. The perfect balance of tradition and modern pastry. Simply exceptional quality."
              </p>
              <div className={styles.user}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRQm67ONsTNnxRiA7SFkiHEOQovTbCC5kK0RpvxEDjiqhq0Jbbc4ZGwdpURl8AM3fCrj7Y-MEmKATpa6Xg6cagS7kQIgdi5sDQy1bxRPwzLETICU15gUx50SmUlwx6J6ah00CQ64WfnBhM3YjY8fR6M0K9ST0N4tZAxBKyYllFk7ZtietLiEdmt8l6iFtfTBqPG63NVuWtQOol5t2xMJup6RFJnhfI71x5gwJEzXYu21ZCPxGR5XyO" 
                  alt="Vikram Mehta" 
                  className={styles.avatar}
                />
                <div>
                  <h4 className={styles.username}>Vikram Mehta</h4>
                  <span className={styles.userRole}>Verified Customer</span>
                </div>
              </div>
            </div>

            <div className={styles.testimonialCard}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className={styles.quote}>
                "Their savory puffs are addictive! The paneer tikka puff was still warm and perfectly flaky when it arrived. 10/10 delivery experience."
              </p>
              <div className={styles.user}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmXPDiK5WcizGD33PjaFvOCT0JtT1uYs9Ae0SWdZRYsZ9kj1o5NQgrfvwE3YojJ5x3HJNZO3aZsuk6F-EdOP5jmUqMutO4hszPBU4gB_BMKM4-iyU4V_ZlJGQOlb_cFEYSXgkdqCdeT8GnSXrJVeJuiaSW1Z5QySGAbRTOfqUoZVTB8bIP2CnT_B0PaGALzOB0GUvC2e7I_QouabqYute4BDYpmVSbTJZHPQaIprWeJLtMMJwN44ny" 
                  alt="Riya Kapoor" 
                  className={styles.avatar}
                />
                <div>
                  <h4 className={styles.username}>Riya Kapoor</h4>
                  <span className={styles.userRole}>Verified Customer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
