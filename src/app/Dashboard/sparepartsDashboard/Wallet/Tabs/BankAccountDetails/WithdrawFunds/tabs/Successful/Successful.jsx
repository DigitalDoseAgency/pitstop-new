'use client'
import React from 'react'
import { motion } from 'framer-motion'
import styles from './Successful.module.css'

const Successful = ({ onGoToWallet = () => {}, onViewTransactions = () => {} }) => {
  // SVG path length for animation (approx)
  const circlePath = "M34 2.5a31.5 31.5 0 1 1 0 63a31.5 31.5 0 1 1 0-63z"
  const checkPath = "M21 34l8 8 16-18"

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Withdrawal Request Successful!</h1>
      <p className={styles.subtitle}>Your withdrawal request has been placed successfully!</p>

      <div className={styles.iconWrap}>
        <svg viewBox="0 0 72 72" className={styles.iconSvg} aria-hidden>
          {/* circle background fill */}
          <circle cx="36" cy="36" r="31" className={styles.bgCircle} />
        </svg>

        {/* animated check inside a circle using framer-motion */}
        <motion.svg viewBox="0 0 72 72" className={styles.animSvg} aria-hidden>
          <motion.circle
            cx="36"
            cy="36"
            r="31"
            fill="transparent"
            stroke="#f7b82b"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          <motion.path
            d={checkPath}
            fill="transparent"
            stroke="#f7b82b"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
          />
        </motion.svg>
      </div>

      <p className={styles.message}>
        The amount will be credited to your registered bank account within 24 hours. If not, please contact support
      </p>

      <div className={styles.actions}>
        <button className={`${styles.btn} ${styles.ghost}`} onClick={onGoToWallet}>Go to Wallet</button>
        <button className={`${styles.btn} ${styles.primary}`} onClick={onViewTransactions}>View Transactions</button>
      </div>
    </div>
  )
}

export default Successful
