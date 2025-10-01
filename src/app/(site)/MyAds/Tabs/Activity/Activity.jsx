'use client'
import React, { useMemo, useState } from "react";
import style from "./activity.module.css";
import ListingModal from "./ListingModal/ListingModal";

/**
 * Usage:
 * <Activity data={stats} />
 * or
 * <Activity stats={stats} />
 *
 * data = {
 *  summary: [{id,title,value,change}, ...],
 *  filters: [{id,label,count}, ...] (optional),
 *  listings: [{id,title,year,location,price,variant,impressions,clicks,leads,lastViewed,badges,image}, ...] (optional)
 * }
 */
const Activity = (props) => {
  const data = props.data || props.stats || {};
  const summary = Array.isArray(data.summary) ? data.summary : [];
  const listings = Array.isArray(data.listings) ? data.listings : [];
  const incomingFilters = Array.isArray(data.filters) ? data.filters : null;

  const [activeFilter, setActiveFilter] = useState(null);
  const [openListingId, setOpenListingId] = useState(null);

  const gradients = [style.purple, style.gold, style.green, style.red];

  // default filters if not provided
  const defaultFilters = [
    { id: "new", label: "New Leads", count: listings.filter(l => l.badges?.includes("New Lead")).length || 3 },
    { id: "high", label: "High Impressions", count: listings.filter(l => l.impressions > 1500).length || 5 },
    { id: "lowconv", label: "Low Conversion", count: listings.filter(l => (l.leads ?? 0) < 5).length || 2 },
    { id: "exp", label: "Expiring List", count: listings.filter(l => l.badges?.some(b => /expir/i.test(b))).length || 1 },
  ];
  const usedFilters = incomingFilters && incomingFilters.length ? incomingFilters : defaultFilters;

  const ChartIcon = ({ inverted }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 17h3l4-6 4 8 5-12" stroke={inverted ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.45)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  // Apply filter to listings
  const filteredListings = useMemo(() => {
    if (!activeFilter) return listings;
    switch (activeFilter) {
      case "new":
        return listings.filter(l => l.badges?.includes("New Lead"));
      case "exp":
        return listings.filter(l => l.badges?.some(b => /expir/i.test(b)));
      case "high":
        return listings.filter(l => (l.impressions ?? 0) > 1500);
      case "lowconv":
        return listings.filter(l => (l.leads ?? 0) < 5);
      default:
        // allow custom filter ids matching badge text
        return listings.filter(l => l.badges?.includes(activeFilter));
    }
  }, [activeFilter, listings]);

  const openModalById = (id) => {
    setOpenListingId(id);
    // optionally you could push shallow history here if desired
  };

  const closeModal = () => setOpenListingId(null);

  return (
    <section className={style.activityWrap}>
      {/* Summary cards */}
      <div className={style.cards}>
        {(summary.length ? summary : [1,2,3,4]).map((s, idx) => {
          const isSkeleton = !summary.length;
          const item = isSkeleton ? {} : s;
          const gradClass = gradients[idx % gradients.length];
          const isNegative = !isSkeleton && typeof item.change === "string" && item.change.trim().startsWith("-");
          return (
            <article key={isSkeleton ? idx : item.id} className={`${style.card} ${isSkeleton ? style.skeleton : gradClass}`}>
              <div className={style.cardTop}>
                <span className={style.cardTitle}>{isSkeleton ? "" : item.title}</span>
                <div className={style.iconWrap}><ChartIcon inverted /></div>
              </div>

              <div className={style.cardBottom}>
                <div className={style.value}>{isSkeleton ? "" : item.value}</div>
                <div className={`${style.change} ${isNegative ? style.negative : style.positive}`}>{isSkeleton ? "" : item.change}</div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick Filters */}
      <div className={style.filtersWrap}>
        <div className={style.filtersBox}>
          <div className={style.filterLabel}>Quick Filters:</div>
          <div className={style.filtersList}>
            {usedFilters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  className={`${style.filterPill} ${isActive ? style.activePill : ""}`}
                  onClick={() => setActiveFilter(isActive ? null : f.id)}
                  type="button"
                >
                  <span className={style.pillText}>{f.label}</span>
                  <span className={style.pillCount}>({f.count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Listing rows (rendered inline here, responsive) */}
      <div className={style.listingList}>
        {filteredListings.length === 0 ? (
          <div className={style.emptyState}>No listings to show.</div>
        ) : (
          filteredListings.map(item => (
            <div
              className={style.listingCard}
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => openModalById(item.id)}
              onKeyDown={(e) => { if (e.key === 'Enter') openModalById(item.id) }}
            >
              <div className={style.thumb}>
                <img src={item.image} alt={item.title} onError={(e)=>{ e.currentTarget.src = 'https://via.placeholder.com/140x90?text=No+Image'; }} />
              </div>

              <div className={style.listingContent}>
                <div className={style.rowTop}>
                  <h3 className={style.title}>{item.title} <span className={style.year}>- {item.year}</span></h3>
                  <div className={style.badges}>
                    {item.badges?.map((b, i) => (
                      <span key={i} className={`${style.badge} ${/expir/i.test(b) ? style.badgeWarn : ( /new/i.test(b) ? style.badgeSuccess : style.badgeInfo)}`}>{b}</span>
                    ))}
                  </div>
                </div>

                <div className={style.meta}>
                  <div className={style.metaLeft}>
                    <div className={style.location}>{item.location} · <span className={style.price}>{item.price}</span> · {item.variant}</div>
                    <div className={style.metrics}>
                      <span>{(item.impressions ?? 0).toLocaleString()} Impressions</span>
                      <span className={style.dot}>•</span>
                      <span>{item.clicks ?? 0} Clicks</span>
                      <span className={style.dot}>•</span>
                      <span>{item.leads ?? 0} Leads</span>
                    </div>
                    <div className={style.lastView}>⏱ Last viewed {item.lastViewed}</div>
                  </div>

                  <div className={style.actions}>
                    <div className={style.iconRow}>
                      <button
                        className={style.iconBtn}
                        title="Edit"
                        onClick={(e) => { e.stopPropagation(); /* handle edit */ }}
                      >
                        ✎
                      </button>

                      <button
                        className={style.iconBtn}
                        title="View"
                        onClick={(e) => { e.stopPropagation(); openModalById(item.id); }}
                      >
                        👁
                      </button>

                      <button
                        className={style.promoteBtn}
                        title="Promote"
                        onClick={(e) => { e.stopPropagation(); /* handle promote */ }}
                      >
                        Promote ↗
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {openListingId !== null && (
        <ListingModal
          listing={listings.find(l => String(l.id) === String(openListingId))}
          onClose={closeModal}
        />
      )}
    </section>
  );
};

export default Activity;
