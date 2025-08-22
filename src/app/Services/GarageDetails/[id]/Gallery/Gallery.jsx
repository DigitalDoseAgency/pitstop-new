import React from "react";
import styles from "./Gallery.module.css";


const Gallery = () => {
  return (
    <div className={styles.galleryContainer}>

    <section className={styles.gallerySection}>
      <h2 className={styles.title}>
        Our <span className={styles.highlight}>Gallery</span>
      </h2>
      <div className={styles.Desktop}>

      <div className={styles.galleryGrid}>
        <div className={styles.card}><img src="/ServicesAssets/Profile/Galary/img1.png" alt="car1" className={styles.img1}/></div>
        <div className={styles.card}><img src="/ServicesAssets/Profile/Galary/img2.png" alt="car2" className={styles.img2}/></div>
        <div className={styles.card}><img src="/ServicesAssets/Profile/Galary/img3.png" alt="car3" className={styles.img3}/></div>
        <div className={styles.card}><img src="/ServicesAssets/Profile/Galary/img4.png" alt="car4" className={styles.img4}/></div>
        <div className={`${styles.card} ${styles.wide}`}><img src="/ServicesAssets/Profile/Galary/img5.png" alt="car5" className={styles.img5}/></div>
      </div>
      </div>

      <div className={styles.Mobile}>

     <div className={styles.gridMobile}>
        {/* First row */}
        <img src="/ServicesAssets/Profile/Galary/img1Mobile.png" alt="car1" className={styles.itemMobile} />
        <img src="/ServicesAssets/Profile/Galary/img2Mobile.png" alt="car2" className={styles.itemMobile} />

        {/* Second row (wide image) */}
        <img src="/ServicesAssets/Profile/Galary/img3Mobile.png" alt="car3" className={`${styles.itemMobile} ${styles.wideMobile}`} />

        {/* Third row */}
        <img src="/ServicesAssets/Profile/Galary/img4Mobile.png" alt="car4" className={styles.itemMobile} />
        <img src="/ServicesAssets/Profile/Galary/img5Mobile.png" alt="car5" className={`${styles.itemMobile} ${styles.tallMobile}`} />
      </div>
      </div>
    </section>
    </div>
  );
};

export default Gallery;
