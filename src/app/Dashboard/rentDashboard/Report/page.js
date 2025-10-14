import ReportContent from './Component1/ReportContent/ReportContent';

/**
 * Main Report Page.
 * This file serves as the route entry point, importing and rendering the core
 * ReportContent component. The overall responsive wrapper is applied here.
 */
export default function ReportPage() {
  return (
    // Minimal wrapper for background and padding. All layout is handled by ReportContent.
    <div style={{ minHeight: '100vh', padding: '16px', backgroundColor: '#f5f5f5' }}>
      <ReportContent />
    </div>
  );
}
