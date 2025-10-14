'use client'
import React from 'react'
import styles from './Spending.module.css'

const Spending = () => {
  const rows = [
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Wallet', status: 'Paid' },
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Wallet', status: 'Paid' },
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Bank', status: 'Paid' },
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Wallet', status: 'Paid' },
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Card', status: 'Paid' },
    { category: 'Rent Car', date: '12 Jan,2025', credit: 'AED 700', amount: 'AED 45,7000', method: 'Wallet', status: 'Paid' },
  ]

  return (
    <div className={styles.container}>
      <section className={styles.pills}>
        <div className={styles.pill}>
          <div className={styles.pillLabel}>Total Spendings</div>
          <div className={styles.pillValue}>AED 12,000</div>
        </div>

        <div className={styles.pill}>
          <div className={styles.pillLabel}>This Month's Spendings</div>
          <div className={styles.pillValue}>AED 5,000</div>
        </div>

        <div className={styles.pill}>
          <div className={styles.pillLabel}>Last Spending</div>
          <div className={styles.pillValue}>20 Aug 2025</div>
        </div>
      </section>

      <h3 className={styles.historyTitle}>Transaction History</h3>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.colLeft}>
                Category <span className={styles.caret}>▾</span>
              </th>
              <th>Date</th>
              <th>Credit Used</th>
              <th>Amount</th>
              <th>
                Payment Method <span className={styles.caret}>▾</span>
              </th>
              <th className={styles.colRight}>Status</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className={styles.colLeft}>{r.category}</td>
                <td>{r.date}</td>
                <td>{r.credit}</td>
                <td>{r.amount}</td>
                <td>{r.method}</td>
                <td className={styles.paid}>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Spending
