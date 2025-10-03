import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import CardStyles from './Card.module.css';
import styles from './PendingBookings.module.css';

const PendingBookings = () => {
    const initialRequests = [
        { id: 1, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
        { id: 2, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
    ];

    const [requests, setRequests] = useState(initialRequests);

    const handleAction = (id, action) => {
        console.log(`Request ID ${id} ${action}`);
        // Remove the request when action is taken
        setRequests(requests.filter(request => request.id !== id));
    };

    const RequestItem = ({ data }) => (
        <div className={styles.requestItem}>
            {/* Request Header */}
            <div className={styles.requestHeader}>
                <Truck className={styles.truckIcon} />
                <h4 className={styles.requestTitle}>New Booking Request</h4>
            </div>
            
            {/* Request Details */}
            <div className={styles.requestDetails}>
                <div className={styles.detailsLabels}>
                    <span className={styles.detailLabel}>Car:</span>
                    <span className={styles.detailLabel}>Departure:</span>
                    <span className={styles.detailLabel}>Date:</span>
                </div>
                <div className={styles.detailsValues}>
                    <span className={styles.detailValue}>{data.car}</span>
                    <span className={styles.detailValue}>{data.departure}</span>
                    <span className={styles.detailValue}>{data.date}</span>
                </div>
            </div>
            
            {/* Action Buttons */}
            <div className={styles.requestActions}>
                <button 
                    className={styles.viewDetails}
                    onClick={() => console.log(`Viewing details for ${data.id}`)}
                >
                    View details
                </button>
                <div className={styles.actionButtons}>
                    <button 
                        className={styles.declineButton}
                        onClick={() => handleAction(data.id, 'Declined')}
                    >
                        Decline
                    </button>
                    <button 
                        className={styles.acceptButton}
                        onClick={() => handleAction(data.id, 'Accepted')}
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <div className={`${CardStyles.card} ${styles.container}`}>
            <h3 className={styles.title}>Pending Bookings</h3>
            <div className={styles.requestsList}>
                {requests.map((req) => (
                    <RequestItem key={req.id} data={req} />
                ))}
            </div>
        </div>
    );
};

export default PendingBookings;