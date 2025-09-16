'use client'
import React from 'react'
import styles from './Earnings.module.css'

const Earnings = () => {
  const transactions = [
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
    { service: 'Rent Car', orderId: 'xxxx123', date: '12 Jan, 2025', amount: 'AED 45,7000', status: 'Paid' },
  ]

  return (
    <div className={styles.container}>
      <div className={styles.topRow}>
        <div /> {/* spacer so withdraw sits right */}
        <button className={styles.withdrawButton}>Withdraw</button>
      </div>

      <section className={styles.summary}>
        <div className={styles.summaryBox}>
          <div className={styles.boxLabel}>Balance</div>
          <div className={styles.boxValue}>AED 75,9000</div>
        </div>

        <div className={styles.summaryBox}>
          <div className={styles.boxLabel}>Total Earnings</div>
          <div className={styles.boxValue}>AED 75,9000</div>
        </div>

        <div className={styles.summaryBox}>
          <div className={styles.boxLabel}>This Month’s Earnings</div>
          <div className={styles.boxValue}>AED 15,9000</div>
        </div>

        <div className={styles.summaryBox}>
          <div className={styles.boxLabel}>Last Payout</div>
          <div className={styles.boxValue}>20 Aug 2025</div>
        </div>
      </section>

      <h3 className={styles.historyTitle}>Transaction History</h3>

      <div className={styles.tableCard}>
        <table className={styles.transactionTable}>
          <thead>
            <tr>
              <th>Service</th>
              <th>Order ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th className={styles.statusHead}>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <tr key={i}>
                <td>{tx.service}</td>
                <td>{tx.orderId}</td>
                <td>{tx.date}</td>
                <td>{tx.amount}</td>
                <td className={styles.paidStatus}>{tx.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Earnings
