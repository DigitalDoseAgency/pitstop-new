import React, { useMemo, useState } from "react";
import style from "./transaction.module.css";

// Accept transactionStats OR data OR stats for safety
const Transaction = (props) => {
  const transactionStats = props.transactionStats || props.data || props.stats || {};
  const { summary = [], transactions = [] } = transactionStats;

  const [query, setQuery] = useState("");
  const [promotionFilter, setPromotionFilter] = useState("All Promotions");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const promotions = useMemo(() => {
    const setP = new Set(transactions.map((t) => t.promotionType));
    return ["All Promotions", ...Array.from(setP)];
  }, [transactions]);

  const statuses = useMemo(() => {
    const setS = new Set(transactions.map((t) => t.status));
    return ["All Status", ...Array.from(setS)];
  }, [transactions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions.filter((t) => {
      if (promotionFilter !== "All Promotions" && t.promotionType !== promotionFilter)
        return false;
      if (statusFilter !== "All Status" && t.status !== statusFilter) return false;

      if (!q) return true;
      const inFields =
        (t.transactionId || "").toLowerCase().includes(q) ||
        (t.descriptionTitle || "").toLowerCase().includes(q) ||
        (t.descriptionSub || "").toLowerCase().includes(q);
      return inFields;
    });
  }, [transactions, query, promotionFilter, statusFilter]);

  return (
    <div className={style.container}>
      <div className={style.summaryRow}>
        {summary.length ? (
          summary.map((s) => (
            <div key={s.id} className={style.summaryCard}>
              <div className={style.summaryTop}>
                <div className={style.summaryTitle}>{s.title}</div>
                <div className={style.iconCircle} aria-hidden>↗</div>
              </div>
              <div className={style.summaryValueRow}>
                <div className={style.summaryValue}>{s.value}</div>
                <div className={style.summaryChange}>{s.change}</div>
              </div>
            </div>
          ))
        ) : (
          <div className={style.noData}>No summary available</div>
        )}
      </div>

      <div className={style.controls}>
        <h3 className={style.historyTitle}>Transaction History</h3>

        <div className={style.controlsRow}>
          <input
            className={style.searchInput}
            placeholder="Search Transaction ID or Booking"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className={style.select}
            value={promotionFilter}
            onChange={(e) => setPromotionFilter(e.target.value)}
          >
            {promotions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            className={style.select}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={style.tableWrap}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Transaction ID</th>
              <th>Description</th>
              <th>Promotion Type</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className={style.noData}>
                  No transactions found
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div className={style.dateLabel}>{t.dateLabel}</div>
                    <div className={style.timeLabel}>{t.timeLabel}</div>
                  </td>
                  <td className={style.txId}>{t.transactionId}</td>
                  <td>
                    <div className={style.descTitle}>{t.descriptionTitle}</div>
                    <div className={style.descSub}>{t.descriptionSub}</div>
                  </td>
                  <td>
                    <span className={style.promoBadge}>{t.promotionType}</span>
                  </td>
                  <td>{t.displayAmount || `AED ${t.amount}`}</td>
                  <td>
                    <span
                      className={
                        t.status === "Completed"
                          ? style.statusCompleted
                          : t.status === "Refunded"
                          ? style.statusRefunded
                          : style.statusPending
                      }
                    >
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transaction;
