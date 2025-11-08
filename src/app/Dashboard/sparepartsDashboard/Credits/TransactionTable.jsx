"use client";
import React from "react";
import Image from "next/image";
import "./Transaction.css";
import { useSpareDashboardStore } from "@/store/useSpareDashboardStore";

const TransactionTable = () => {
  const { transactions } = useSpareDashboardStore(); // ✅ Zustand state

  return (
    <div className="transaction-container">
      <div className="transaction-header">
        <h3>
          <span className="icon">
            <Image
              src="/SpareAssets/Transaction.png"
              alt="Transaction Icon"
              width={20}
              height={20}
              priority
            />
          </span>
          Transaction Details
        </h3>
        <a href="#" className="view-all">View All</a>
      </div>

      <hr className="divider" />

      <table className="transaction-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>ID</th>
            <th>Credits Used</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, index) => (
            <tr key={index}>
              <td data-label="Title">{t.title}</td>
              <td data-label="ID">{t.id}</td>
              <td data-label="Credits Used">{t.credits}</td>
              <td data-label="Status" className={`status-${t.status.toLowerCase()}`}>{t.status}</td>
              <td data-label="Amount">{t.amount}</td>
              <td data-label="Payment">{t.payment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
