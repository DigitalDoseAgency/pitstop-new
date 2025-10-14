'use client'
import React from "react";
import styles from "./WithdrawFunds.module.css";

const WithdrawFunds = ({ balance = "AED 75,900.00", onCancel, onContinue }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h2 className={styles.title}>Withdraw Funds</h2>
        <p className={styles.subtitle}>
          Enter the amount you want to withdraw from your wallet balance
        </p>

        <p className={styles.balance}>
          <strong>Current Balance:</strong> <span>{balance}</span>
        </p>

        <label className={styles.label} htmlFor="amount">
          Enter Amount
        </label>

        <div className={styles.inputRow}>
          <div className={styles.inputPrefix}>AED</div>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            className={styles.input}
          />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.btn} ${styles.cancel}`}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.continue}`}
            onClick={onContinue}   
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default WithdrawFunds;
