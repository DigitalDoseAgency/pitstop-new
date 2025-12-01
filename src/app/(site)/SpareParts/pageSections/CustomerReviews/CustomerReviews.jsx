"use client";

import React from 'react';
import styles from './CustomerReviews.module.css';

const mockReviews = [
    {
        id: 1,
        title: "Loved the product!",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen.",
        author: "Preeti",
        avatarUrl: "https://placehold.co/100x100/f4b520/fff?text=P", // Placeholder image
    },
    {
        id: 2,
        title: "Loved the product!",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen.",
        author: "Preeti",
        avatarUrl: "https://placehold.co/100x100/f4b520/fff?text=P",
    },
    {
        id: 3,
        title: "Loved the product!",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen.",
        author: "Preeti",
        avatarUrl: "https://placehold.co/100x100/f4b520/fff?text=P",
    },
];

const CustomerReviews = () => {
    return (
        <div className={styles.reviewsSection}>
            <h2 className={styles.sectionTitle}>
                Customer Reviews
            </h2>
            
            <div className={styles.reviewsGrid}>
                {mockReviews.map((review) => (
                    <div key={review.id} className={styles.reviewCard}>
                        
                        {/* Gradient Header Section (Yellow/Orange fade) */}
                        <div className={styles.headerGradient}>
                            {/* Avatar Circle */}
                            <div className={styles.avatarContainer}>
                                <img 
                                    src={review.avatarUrl} 
                                    alt={`Avatar of ${review.author}`}
                                    className={styles.avatar}
                                    onError={(e) => {
                                        e.target.onerror = null; 
                                        e.target.src = "https://placehold.co/100x100/f4b520/fff?text=User";
                                    }}
                                />
                            </div>
                        </div>

                        {/* White Content Box */}
                        <div className={styles.reviewContent}>
                            <h3 className={styles.reviewTitle}>{review.title}</h3>
                            <p className={styles.reviewText}>{review.text}</p>
                            <p className={styles.reviewAuthor}>{review.author}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerReviews;