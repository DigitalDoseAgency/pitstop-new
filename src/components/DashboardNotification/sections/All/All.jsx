"use client";

import React, { useEffect, useState } from "react";
import styles from "./all.module.css";

const All = ({ id, label = "All", api }) => {
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    if (!api) {
      // mock data
      setItems([
        {
          id: "m1",
          title: "Inspection Report Request",
          message: "Someone requested Inspection Report for Kia",
          time: "about 4 hours ago",
          actionLabel: "View Listing",
        },
        {
          id: "m2",
          title: "1 reaction to Bird is the word",
          message: "Brian Griffin reacted",
          time: "about 1 year ago",
        },
      ]);
      return () => (mounted = false);
    }

    setLoading(true);
    setError(null);

    fetch(api, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setItems(Array.isArray(data) ? data : data.notifications ?? []);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message ?? "Failed to load");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [api]);

  const handleAction = (item) => {
    if (item.onAction) item.onAction(item);
    else console.log("action:", item);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.metaHeader}>
        <strong>{label}</strong>
      </div>

      {loading && <div className={styles.status}>Loading...</div>}
      {error && <div className={styles.statusError}>{error}</div>}

      {!loading && !error && (!items || items.length === 0) && (
        <div className={styles.empty}>No notifications</div>
      )}

      {!loading && !error && items && (
        <div className={styles.list}>
          {items.map((it) => (
            <div key={it.id} className={styles.item}>
              <div className={styles.left}>
                <div className={styles.avatar}>
                  {it.avatarUrl ? (
                    <img src={it.avatarUrl} alt="avatar" />
                  ) : (
                    <div className={styles.avatarFallback}>
                      {(it.title && it.title[0]) || "U"}
                    </div>
                  )}
                </div>

                <div className={styles.meta}>
                  <div className={styles.title}>{it.title}</div>
                  {it.message && <div className={styles.message}>{it.message}</div>}
                  {it.time && <div className={styles.time}>{it.time}</div>}
                </div>
              </div>

              {it.actionLabel && (
                <div className={styles.action}>
                  <button className={styles.actionBtn} onClick={() => handleAction(it)}>
                    {it.actionLabel}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className={styles.pagination}>{/* implement paging later */}</div>
    </div>
  );
};

export default All;
