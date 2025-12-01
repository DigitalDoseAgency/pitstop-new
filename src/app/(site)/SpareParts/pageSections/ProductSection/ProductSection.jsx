// import React from 'react';
// import { ChevronRight } from 'lucide-react';
// import styles from './ProductSection.module.css';

// const mockProducts = [
//     {
//         id: 1,
//         name: "BMW 5-Series Fog Lamps",
//         rating: 4.5,
//         reviews: 97,
//         originalPrice: 500.00,
//         discount: 10,
//         currentPrice: 350.00,
//         imageUrl: "https://placehold.co/200x150/ffffff/000?text=Fog+Lamps",
//     },
//     {
//         id: 2,
//         name: "Front Grill Set",
//         rating: 4.5,
//         reviews: 97,
//         originalPrice: 700.00,
//         discount: 10,
//         currentPrice: 620.00,
//         imageUrl: "https://placehold.co/200x150/ffffff/000?text=Front+Grill",
//     },
//     {
//         id: 3,
//         name: "Mounting Clips & Screws",
//         rating: 4.5,
//         reviews: 97,
//         originalPrice: 80.00,
//         discount: 10,
//         currentPrice: 70.00,
//         imageUrl: "https://placehold.co/200x150/ffffff/000?text=Clips+%26+Screws",
//     },
//     {
//         id: 4,
//         name: "BMW 5-Series Fog Lamps",
//         rating: 4.5,
//         reviews: 97,
//         originalPrice: 500.00,
//         discount: 10,
//         currentPrice: 350.00,
//         imageUrl: "https://placehold.co/200x150/ffffff/000?text=Fog+Lamps",
//     },
// ];

// // Component to render the star ratings
// const RatingStars = ({ rating }) => {
//     const fullStars = Math.floor(rating);
//     const starColor = '#f4b520';
//     const emptyColor = '#ccc';

//     const starIcon = (fill) => (
//         <svg 
//             xmlns="http://www.w3.org/2000/svg" 
//             width="14" 
//             height="14" 
//             viewBox="0 0 24 24" 
//             fill={fill} 
//             stroke="currentColor" 
//             strokeWidth="0" 
//             strokeLinecap="round" 
//             strokeLinejoin="round" 
//             style={{ marginRight: '1px' }}
//         >
//             <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
//         </svg>
//     );

//     return (
//         <div className={styles.stars}>
//             {[...Array(fullStars)].map((_, i) => starIcon(starColor))}
//             {[...Array(5 - fullStars)].map((_, i) => starIcon(emptyColor))}
//         </div>
//     );
// };

// const ProductSection = ({ product }) => {
//     return (
//         <div className={styles.productCard}>
//             <div className={styles.imageContainer}>
//                 <img 
//                     src={product.imageUrl} 
//                     alt={product.name} 
//                     className={styles.productImage}
//                     onError={(e) => {
//                         e.target.onerror = null; 
//                         e.target.src = `https://placehold.co/200x150/ccc/000?text=${product.name.substring(0, 10)}`;
//                     }}
//                 />
//             </div>
            
//             <h3 className={styles.productName}>{product.name}</h3>

//             <div className={styles.ratingContainer}>
//                 <RatingStars rating={product.rating} />
//                 <span className={styles.reviewCount}>({product.reviews})</span>
//                 {/* Simulated review count icon 💬 */}
//                 <span className={styles.reviewCount} style={{ marginLeft: '10px' }}>| 💬 97</span> 
//             </div>
            
//             <div className={styles.priceRow}>
//                 <div className={styles.priceDetails}>
//                     <div className={styles.originalPrice}>
//                         AED {product.originalPrice.toFixed(2)}
//                         <span className={styles.discountBadge}>-{product.discount}%</span>
//                     </div>
//                     <div className={styles.currentPrice}>
//                         AED {product.currentPrice.toFixed(2)}
//                     </div>
//                 </div>

//                 <button className={styles.addButton}>
//                     <ChevronRight size={24} className={styles.arrowIcon} />
//                 </button>
//             </div>
//         </div>
//     );
// };

// const ProductSection = () => {
//     return (
//         <div className={styles.productSection}>
//             <div className={styles.headerContainer}>
//                 <h2 className={styles.title}>You may like</h2>
//                 <button className={styles.submitButton}>Submit</button>
//             </div>

//             <div className={styles.productGrid}>
//                 {mockProducts.map((product) => (
//                     <ProductSection key={product.id} product={product} />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default ProductSection;