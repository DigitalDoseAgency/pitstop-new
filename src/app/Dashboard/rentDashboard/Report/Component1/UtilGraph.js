// UtilGraph.js
export default function UtilGraph() {
    // Hardcoded data with manual percentages
    const utilizationData = [
        { vehicle: "BMW", percentage: 90 },
        { vehicle: "AUDI", percentage: 75 },
        { vehicle: "MERCEDES", percentage: 60 },
        { vehicle: "TOYOTA", percentage: 45 },
        { vehicle: "HONDA", percentage: 85 },
        { vehicle: "FORD", percentage: 70 }
    ];

    // Define specific colors used in the image
    const UTIL_COLORS = ['#F9CC00', '#77BF72', '#6C81CB', '#273C87']; 

    const getBarColor = (index) => {
        return UTIL_COLORS[index % UTIL_COLORS.length];
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            marginTop: '16px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            width: '100%',
            padding: '20px',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#1a202c',
                marginBottom: '10px'
            }}>
                Vehicle Utilization
            </div>
            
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