import React from 'react'
import TopGrade from './MobileGrade/TopGrade'
import DesktopGrade from './DesktopGrade/DesktopGrade'
import styles from './MainTopGrade.module.css'

const MainTopGrade = () => {
  return (
    <div>
      {/* Mobile (≤786px) */}
      <div className={styles.mobile}>
        <TopGrade />
      </div>

      {/* Desktop (>786px) */}
      <div className={styles.desktop}>
        <DesktopGrade />
      </div>
    </div>
  )
}

export default MainTopGrade
