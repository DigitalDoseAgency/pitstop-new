"use client";
import React from "react";
import Image from "next/image";
import "./Transaction.css";

const TransactionTable = () => {
  const transactions = [
    { title: "Spare Parts", id: "123.456", credits: 200, status: "Complete", amount: "AED 200", payment: "Wallet" },
    { title: "Promotion", id: "123.789", credits: 180, status: "Pending", amount: "AED 180", payment: "Card" },
    { title: "Maintenance", id: "987.654", credits: 250, status: "Failed", amount: "AED 250", payment: "Wallet" },
    { title: "Accessories", id: "654.321", credits: 100, status: "Complete", amount: "AED 100", payment: "Cash" },
  ];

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
