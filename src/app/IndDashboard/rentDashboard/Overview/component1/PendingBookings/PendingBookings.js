// component1/PendingBookings/PendingBookings.js

import React from 'react';
import { Truck } from 'lucide-react';
import { useRentDashboardStore } from '../../../../../../store/rentDashboard/creditsStore'; // Adjust path
import CardStyles from '../../css/Card.module.css';
import styles from './PendingBookings.module.css';

const PendingBookings = () => {
    // Select state and actions
    const requests = useRentDashboardStore(state => state.pendingBookings);
    const acceptPendingBooking = useRentDashboardStore(state => state.acceptPendingBooking);
    const declinePendingBooking = useRentDashboardStore(state => state.declinePendingBooking);

    const handleAction = (id, action) => {
        if (action === 'Accepted') {
            acceptPendingBooking(id);
        } else if (action === 'Declined') {
            declinePendingBooking(id);
        }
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
                {requests.length > 0 ? (
                    requests.map((req) => (
                        <RequestItem key={req.id} data={req} />
                    ))
                ) : (
                    <p className={styles.noRequests}>No pending booking requests.</p>
                )}
            </div>
        </div>
    );
};

export default PendingBookings;