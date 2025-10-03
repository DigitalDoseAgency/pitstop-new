import styles from './QualityMatrices.module.css';

const metricsData = [
  {
    value: "97%",
    label: "Quality Score",
    details: [
      { label: "Top 5 in the segment", value: "98%", color: "blue" },
      { label: "What great looks like", value: "100%", color: "green" },
    ],
  },
  {
    value: "100%",
    label: "Verified Listings",
    details: [
      { label: "Top 5 in the segment", value: "100%", color: "blue" },
      { label: "What great looks like", value: "100%", color: "green" },
    ],
  },
  {
    value: "8%",
    label: "Exposure",
    details: [
      { label: "Top 5 in the segment", value: "1%", color: "blue" },
      { label: "What great looks like", value: "27%", color: "green" },
    ],
  },
  {
    value: "2.9",
    label: "Leads per Listings",
    details: [
      { label: "Top 5 in the segment", value: "1.24", color: "blue" },
      { label: "What great looks like", value: "4.93", color: "green" },
    ],
  },
];

export default function QualityMatrices() {
  return (
    <div className={styles.metricsContainer}>
      {metricsData.map((metric, index) => (
        <div key={index} className={styles.metricCard}>
          {/* Main Metric Value and Label */}
          <div className={styles.metricValue}>{metric.value}</div>
          <div className={styles.metricLabel}>{metric.label}</div>

          {/* Divider Line */}
          <hr className={styles.metricDivider} />

          {/* Details Section */}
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