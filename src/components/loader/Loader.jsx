import React from 'react';
import styles from './Loader.module.css';

const Loader = () => {
  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <div className={styles.logoSkeleton}></div>
        <div className={styles.loginSkeleton}></div>
      </header>

      <main className={styles.main}>
        <div className={styles.hero}></div>

        <div className={styles.sectionGrid}>
          <div className={styles.cardLarge}></div>
          <div className={styles.cardMedium}></div>
          <div className={styles.cardSmall}></div>
          <div className={styles.cardMedium}></div>
          <div className={styles.cardLarge}></div>
          <div className={styles.cardSmall}></div>
        </div>

        <div className={styles.textLine}></div>
        <div className={styles.textLineShort}></div>

        <div className={styles.wideSection}></div>

        <div className={styles.sectionGrid}>
          <div className={styles.cardSmall}></div>
          <div className={styles.cardSmall}></div>
          <div className={styles.cardMedium}></div>
          <div className={styles.cardLarge}></div>
        </div>

        <div className={styles.textLine}></div>
        <div className={styles.textLine}></div>
      </main>
    </div>
  );
};

export default Loader;
