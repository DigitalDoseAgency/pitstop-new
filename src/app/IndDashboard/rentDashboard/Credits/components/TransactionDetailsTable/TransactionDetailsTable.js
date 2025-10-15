import styles from './TransactionDetailsTable.module.css';
import { Edit, Trash2 } from 'lucide-react';
import { useCreditsStore } from '../../../../../../store/rentDashboard/creditsStore';

export default function TransactionDetailsTable() {
  const { transactions, loading, deleteTransaction, updateTransaction } = useCreditsStore();

  const handleEdit = (transactionId) => {
    // In real implementation, this would open a modal or form
    const updates = { type: 'Updated Promotion' }; // Example updates
    updateTransaction(transactionId, updates);
  };

  const handleDelete = (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(transactionId);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading transactions...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Transaction Details</h2>
        <button className={styles.viewAll}>View All</button>
      </div>
      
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
                    {transaction.transactionId}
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
                      <button 
                        className={styles.actionBtn} 
                        onClick={() => handleEdit(transaction.transactionId)}
                        aria-label="Edit transaction"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className={styles.actionBtn} 
                        onClick={() => handleDelete(transaction.transactionId)}
                        aria-label="Delete transaction"
                      >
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