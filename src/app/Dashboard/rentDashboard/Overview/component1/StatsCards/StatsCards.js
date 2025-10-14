import React from 'react';
import styles from './StatsCards.module.css'; // Peer CSS import

const StatCard = ({ number, title, color }) => (
    // Color comes from CSS variables defined in OverviewPage.module.css (a peer file)
    <div className={styles.statCard} style={{ backgroundColor: color, color: 'white' }}>
        <p className={styles.number}>{number}</p>
        <p className={styles.title}>{title}</p>
    </div>
);

export default function StatsCards() {
    return (
        <div className={styles.statsGrid}>
            {/* Mapped to colors defined in OverviewPage.module.css */}
            <StatCard number="23" title="Active Listings" color="var(--pitstop-blue)" />
            <StatCard number="680" title="Total Impressions" color="var(--pitstop-yellow)" />
            <StatCard number="1,230" title="Total Clicks" color="var(--pitstop-green)" />
            <StatCard number="15" title="Shared" color="var(--pitstop-red)" />
            <StatCard number="37" title="Saved" color="var(--pitstop-purple)" />
        </div>
    );
};