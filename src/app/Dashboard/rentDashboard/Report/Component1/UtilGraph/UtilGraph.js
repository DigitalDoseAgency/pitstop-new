// UtilGraph.js
// NOTE: Assuming styles are passed via CSS module or inline styles are used

export default function UtilGraph({ data: utilizationData = [] }) {
    
    // Define specific colors used in the image
    const UTIL_COLORS = ['#F9CC00', '#77BF72', '#6C81CB', '#273C87']; 

    const getBarColor = (index) => {
        return UTIL_COLORS[index % UTIL_COLORS.length];
    };

    if (!utilizationData || utilizationData.length === 0) return null; // Handle loading/empty state

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            marginTop: '16px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            width: '100%',
            // Removed padding/background/shadow to let parent ReportContent CSS handle it
            // padding: '20px', 
            // backgroundColor: 'white',
            // borderRadius: '12px',
            // boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
            {/* Title is removed here, as it's typically in the parent card header */}
            
            {utilizationData.map((item, index) => (
                <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    width: '100%'
                }}>
                    {/* Vehicle Name Label */}
                    <div style={{
                        fontSize: '14px',
                        color: '#374151',
                        width: '80px',
                        flexShrink: 0,
                        fontWeight: 500,
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                    }}>
                        {item.vehicle}
                    </div>
                    
                    {/* Progress Bar Wrapper (Background track) */}
                    <div style={{
                        flexGrow: 1,
                        height: '8px',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        backgroundColor: '#f3f4f6',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        minWidth: '150px'
                    }}>
                        {/* Progress Fill (Dynamically colored and sized) */}
                        <div 
                            style={{ 
                                height: '100%',
                                borderRadius: '4px',
                                transition: 'all 0.5s ease-out',
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                width: `${item.percentage}%`, 
                                backgroundColor: getBarColor(index),
                                display: 'block'
                            }}
                        ></div>
                    </div>
                    
                    {/* Percentage Value */}
                    <div style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#1f2937',
                        width: '40px',
                        textAlign: 'right',
                        flexShrink: 0,
                        fontFamily: "'Plus Jakarta Sans', sans-serif"
                    }}>
                        {item.percentage}%
                    </div>
                </div>
            ))}
        </div>
    );
}