// component1/QualityMetrics/QualityMetrics.js

import { useRentDashboardStore } from '../../../../../../store/rentDashboard/creditsStore'; // Adjust path
import styles from './QualityMatrices.module.css';

export default function QualityMatrices() {
    // Select static data from the store
    const metricsData = useRentDashboardStore(state => state.qualityMetrics);

    return (
        <div className={styles.metricsContainer}>
            {metricsData.map((metric, index) => (
                // ... (JSX remains unchanged)
                <div key={index} className={styles.metricCard}>
                    <div className={styles.metricValue}>{metric.value}</div>
                    <div className={styles.metricLabel}>{metric.label}</div>
                    <hr className={styles.metricDivider} />
                    <div className={styles.detailsSection}>
                        {metric.details.map((detail, dIndex) => (
                            <div key={dIndex} className={styles.metricDetail}>
                                <div className={styles.detailLabel}>{detail.label}</div>
                                <div className={`${styles.detailValue} ${styles[detail.color]}`}>
                                    {detail.value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}