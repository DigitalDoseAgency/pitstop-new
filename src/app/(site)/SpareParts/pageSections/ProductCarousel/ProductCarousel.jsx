"use client";

import React from 'react';
import styles from './ProductCarousel.module.css';

// Mock product data with proper image paths
const mockProducts = [
    { 
        id: 1, 
        name: "NGK 7131 Car Plugs", 
        price: 2000, 
        imageUrl: "/SpareAssets/spark_plugs.jpg" 
    },
    { 
        id: 2, 
        name: "Custom brushed aluminum rims 19 inch for Bmw M3 e93 2008", 
        price: 2000, 
        imageUrl: "/SpareAssets/brushedrims.jpg" 
    },
    { 
        id: 3, 
        name: "S Class W222 S65 style Grill (Gloss Black color)", 
        price: 2000, 
        imageUrl: "/SpareAssets/car_grille.jpg" 
    },
    { 
        id: 4, 
        name: "Air Vent Rear Grille", 
        price: 2000, 
        imageUrl: "/SpareAssets/air_vent.jpg" 
    },
    
    // Add more products as needed
];

const ProductCarousel = () => {
    return (
        <div className={styles.carouselSection}>
            <h2 className={styles.sectionTitle}>Popular</h2>
            <div className={styles.carouselContainer}>
                
                {/* Product List Wrapper */}
                <div className={styles.productTrack}>
                    {mockProducts.map(product => (
                        <div key={product.id} className={styles.productCard}>
                            
                            {/* Image Area */}
                            <div className={styles.imageWrapper}>
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className={styles.productImage}
                                    onError={(e) => {
                                        e.target.onerror = null; 
                                        e.target.src = "https://placehold.co/150x150/f9f9f9/333?text=No+Image";
                                    }}
                                />
                            </div>

                            {/* Text Content */}
                            <div className={styles.productDetails}>
                                <p className={styles.productName}>{product.name}</p>
                                <div className={styles.productPrice}>
                                    ₹{product.price.toLocaleString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Next Button (Simulated for UI) */}
                <button className={styles.nextButton} aria-label="Next Products">
                    &gt;
                </button>
            </div>
        </div>
    );
};

export default ProductCarousel;