// Filename: ListingDetail.jsx
'use client'
import React, { useState } from 'react'
import { FiMoreVertical, FiEdit2, FiShare2 } from 'react-icons/fi'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import styles from './listing.module.css'

/**
 * Props:
 *  - listing: object (if null, component uses sample data)
 */
const ListingDetail = ({ listing: incomingListing = null }) => {
  // sample data (used when no listing prop given). Replace with real data or pass listing prop.
  const SAMPLE_LISTING = {
    id: 'l1',
    title: '2022 Mercedes Benz',
    year: 2016,
    location: 'Dubai',
    price: 'AED 2,399,000',
    variant: 'Rolls Royce Ghost -2016',
    impressions: 7000,
    clicks: 589,
    leads: 147,
    lastViewed: '2024-04-25',
    badges: ['Spotlight', 'Premium'],
    image: '/images/car-blue.png',
    specs: { Km: '7,000 Km', Fuel: 'Petrol', Owner: '1st Owner', Trans: 'Automatic', Seats: '5' },
  }

  const listing = incomingListing || SAMPLE_LISTING

  const KPIS = [
    { id: 1, title: 'Active', sub: '20/04/25', big: '40 Days', color: '#E7C23E' },
    { id: 2, title: 'Views', sub: '', big: '589', pct: '+11.01%', color: '#7A83EE' },
    { id: 3, title: 'Total Inquiries', sub: '', big: '147', pct: '+6.08%', color: '#68C897' },
    { id: 4, title: 'Engagement', sub: 'save/shared', big: '59', pct: '+2.67%', color: '#FF9A87' },
    { id: 5, title: 'Confirmed Bookings', sub: '', big: '23', pct: '+6.08%', color: '#7A83EE' },
  ]

  const FEATURES = [
    { id: 'energy', label: 'Energy', value: 45, unit: '%' },
    { id: 'range', label: 'Range', value: 157, unit: 'k%' },
    { id: 'brake', label: 'Break fluid', value: 9, unit: '%' },
    { id: 'tire', label: 'Tire Wear', value: 25, unit: '%' },
  ]

  const [menuOpen, setMenuOpen] = useState(false)

  // fallback specs object so markup always renders badges (prevents Object.entries error)
  const fallbackSpecs = { Km: '—', Fuel: '—', Owner: '—', Trans: '—', Seats: '—' }
  const specs = listing.specs && typeof listing.specs === 'object' ? listing.specs : fallbackSpecs

  // small map to add icons for the spec pills (emoji placeholders — replace with SVG icons if wanted)
  const specIcons = {
    Km: '🧭',
    Fuel: '⛽',
    Owner: '👤',
    Trans: '⚙️',
    Seats: '💺',
  }

  return (
    <div className={styles.pageWrap}>
      <div className={styles.container}>
        {/* KPI row */}
        <div className={styles.kpiRow}>
          {KPIS.map(k => (
            <div key={k.id} className={styles.kpiCard} style={{ background: k.color }}>
              <div className={styles.kpiTop}>
                <div className={styles.kpiTitle}>{k.title}</div>
                <div className={styles.kpiSub}>{k.sub}</div>
              </div>

              <div className={styles.kpiBig}>{k.big}</div>

              {k.pct && <div className={styles.kpiPct}>{k.pct}</div>}
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className={styles.mainGrid}>
          {/* Left large card */}
          <div className={styles.leftCard}>
            <div className={styles.carHeader}>
              <h3 className={styles.carTitle}>{listing.title}</h3>

              <div className={styles.headerActions}>
                <button className={styles.iconBtn} aria-label="share"><FiShare2 /></button>
                <button className={styles.iconBtn} aria-label="edit"><FiEdit2 /></button>

                <div className={styles.menuWrapper}>
                  <button
                    className={styles.iconBtn}
                    onClick={() => setMenuOpen(s => !s)}
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                    aria-label="more actions"
                  >
                    <FiMoreVertical />
                  </button>

                  {menuOpen && (
                    <div className={styles.menuPop} role="menu" onMouseLeave={() => setMenuOpen(false)}>
                      <button className={styles.menuItem}>Edit</button>
                      <button className={styles.menuItem}>Pause / Deactivate</button>
                      <button className={styles.menuItem}>Duplicate</button>
                      <button className={styles.menuItem}>Delete</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.carBody}>
              <div className={styles.carImageWrap} title="Open listing">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className={styles.carImage}
                  onError={(e) => { e.currentTarget.src = '/images/placeholder-320x220.png' }}
                />
                <div className={styles.ellipse}></div>
              </div>

              {/* specs badges row (yellow pills like image 1) */}
              <div className={styles.badgeRow}>
                {Object.entries(specs).map(([k, v]) => (
                  <div key={k} className={styles.specBadge}>
                    <span className={styles.specIcon}>{specIcons[k] ?? '•'}</span>
                    <div className={styles.specText}>
                      <div className={styles.specValue}>{v}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.carFooter}>
                <div>
                  <div className={styles.modelText}>{listing.variant}</div>
                  <div className={styles.priceText}>{listing.price}</div>
                </div>

                <div className={styles.actionChips}>
                  <button className={`${styles.chip} ${styles.spotlight}`}>Spotlight</button>
                  <button className={`${styles.chip} ${styles.premium}`}>Premium</button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className={styles.rightCol}>
            {/* Features */}
            <div className={styles.featuresCard}>
              <div className={styles.sectionTitle}>Features</div>
              <div className={styles.featuresGrid}>
                {FEATURES.map(f => (
                  <div key={f.id} className={styles.featureItem}>
                    <div className={styles.featureLabel}>{f.label}</div>

                    <div className={styles.featureCard}>
                      <div className={styles.progressWrap}>
                        <CircularProgressbar
                          value={Math.min(Number(String(f.value).replace(/\D/g, '')) || 0, 100)}
                          text={f.unit === '%' ? `${f.value}%` : `${f.value}${f.unit}`}
                          styles={buildStyles({
                            pathColor: f.id === 'range' || f.id === 'tire' ? '#f6b045' : '#2ea6ff',
                            textColor: '#111827',
                            trailColor: '#f3f4f6',
                            strokeLinecap: 'round',
                            textSize: '16px'
                          })}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* bottom row: inspection + credits */}
            <div className={styles.bottomRow}>
              <div className={styles.inspectCard}>
                <div className={styles.sectionTitle}>Inspection Report</div>
                <p className={styles.inspectWarn}>This vehicle is not inspected by Pitstop</p>
                <p className={styles.inspectText}>Get Inspection Report from Pitstop</p>
                <button className={styles.primarySmall}>Request Inspection</button>
              </div>

              <div className={styles.creditCard}>
                <div className={styles.creditHeader}>
                  <div className={styles.sectionTitle}>Use Credit</div>
                  <button className={styles.addCreditBtn}>+ Add Credit</button>
                </div>

                <div className={styles.creditList}>
                  <div className={styles.creditRow}><span>Boost</span><span className={styles.creditCost}>100 Credits</span></div>
                  <div className={styles.creditRow}><span>Promotion</span><span className={styles.creditCost}>100 Credits</span></div>
                  <div className={styles.creditRow}><span>Spotlight</span><span className={styles.creditCost}>100 Credits</span></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ListingDetail
