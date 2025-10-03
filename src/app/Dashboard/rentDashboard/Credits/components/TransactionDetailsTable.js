// credits/components/TransactionDetailsTable.js
import styles from './TransactionDetailsTable.module.css';
import { Edit, Trash2 } from 'lucide-react';

const transactions = [
  { type: 'Promotion', id: '123456', deducted: 200, balance: 1340, status: 'Complete', payment: 'Wallet' },
  { type: 'Car Listing', id: '123456', deducted: 200, balance: 1340, status: 'Complete', payment: 'Wallet' },
  { type: 'Bike listing', id: '123456', deducted: 200, balance: 1340, status: 'Complete', payment: 'Wallet' },
];

export default function TransactionDetailsTable() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Transaction Details</h2>
        <button className={styles.viewAll}>View All</button>
      </div>
      
      {/* Table Container with Responsive Behavior */}
      <div className={styles.tableContainer}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead className={styles.tableHead}>
              <tr>
                <th className={styles.th}>Promotion Type</th>
                <th className={styles.th}>Transaction ID</th>
                <th className={styles.th}>Credits Deducted</th>
                <th className={styles.th}>Remaining Balance</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th}>Payment</th>
                <th className={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody className={styles.tableBody}>
              {transactions.map((transaction, index) => (
                <tr key={index} className={styles.tableRow}>
                  <td className={styles.td} data-label="Promotion Type">
                    {transaction.type}
                  </td>
                  <td className={styles.td} data-label="Transaction ID">
                    {transaction.id}
                  </td>
                  <td className={styles.td} data-label="Credits Deducted">
                    {transaction.deducted}
                  </td>
                  <td className={styles.td} data-label="Remaining Balance">
                    {transaction.balance}
                  </td>
                  <td className={styles.td} data-label="Status">
                    <span className={`${styles.status} ${styles.complete}`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className={styles.td} data-label="Payment">
                    {transaction.payment}
                  </td>
                  <td className={styles.td} data-label="Action">
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} aria-label="Edit transaction">
                        <Edit size={16} />
                      </button>
                      <button className={styles.actionBtn} aria-label="Delete transaction">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}