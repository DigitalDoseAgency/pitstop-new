'use client'
import React from 'react'
import styles from './ConfirmBankDetails.module.css'

const ConfirmBankDetails = ({
  withdrawal = { amount: 'AED 7,900', balanceAfter: 'AED 76,000' },
  bank = {
    bankName: 'ICICI Bank',
    accountHolder: 'Sourabh',
    accountNumber: 'XXXX 1234',
    ifsc: 'CIC0001234',
    upi: 'sourabh@icici',
    mobile: 'XXXX 5678'
  },
  onCancel, onContinue
}) => {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Confirm Bank Details</h2>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span>Withdrawal Summary</span>
            <button className={styles.editBtn} aria-label="Edit withdrawal">✎</button>
          </div>
          <div className={styles.row}>
            <div className={styles.label}>Withdrawal Amount</div>
            <div className={styles.value}>{withdrawal.amount}</div>
          </div>
          <div className={styles.row}>
            <div className={styles.label}>Balance After Withdrawal</div>
            <div className={styles.value}>{withdrawal.balanceAfter}</div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span>Bank Details</span>
            <button className={styles.editBtn} aria-label="Edit bank details">✎</button>
          </div>

          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>Bank Name</div>
            <div className={styles.detailValue}>{bank.bankName}</div>
          </div>
          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>Account Holder</div>
            <div className={styles.detailValue}>{bank.accountHolder}</div>
          </div>
          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>Account Number</div>
            <div className={styles.detailValue}>{bank.accountNumber}</div>
          </div>
          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>IFSC Code</div>
            <div className={styles.detailValue}>{bank.ifsc}</div>
          </div>
          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>UPI ID</div>
            <div className={styles.detailValue}>{bank.upi}</div>
          </div>
          <div className={styles.detailRow}>
            <div className={styles.detailLabel}>Registered Mobile Number</div>
            <div className={styles.detailValue}>{bank.mobile}</div>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={`${styles.btn} ${styles.back}`} onClick={onCancel}>Back</button>
        <button className={`${styles.btn} ${styles.confirm}`} onClick={onContinue}>Confirm &amp; Proceed</button>
      </div>
    </div>
  )
}

export default ConfirmBankDetails
