'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './productDetails.module.css';
import {
  FaHeart, FaShare, FaStar, FaPhone, FaWhatsapp, FaChevronRight, FaChevronLeft, FaCheckCircle,
  FaMapMarkerAlt, FaSearchPlus, FaCarSide, FaShieldAlt, FaTools, FaTruck, FaBoxes, FaUserCheck, FaCar, FaArrowRight
} from 'react-icons/fa';
import { IoIosStarHalf, IoIosPricetags } from 'react-icons/io';

const ProductDetails = ({ productId }) => {
  const [activeImage, setActiveImage] = useState('/HomeAssets/SpareParts/ProductDetails/MainImg.png');
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);


  useEffect(() => {
    console.log("Fetch product with ID:", productId);
    // Example: fetch(`/api/products/${productId}`)
    //   .then(res => res.json())
    //   .then(data => setProduct(data));
  }, [productId]);

  const breadcrumbs = ['Home', 'Spare parts', 'Genuine BMW 5-Series Front Bumper - 2023'];

  const images = [
    '/HomeAssets/SpareParts/ProductDetails/MainImg.png',
    '/HomeAssets/SpareParts/ProductDetails/thumbhnailImg.png',
    '/HomeAssets/SpareParts/ProductDetails/thumbhnailImg2.png',
    '/HomeAssets/SpareParts/ProductDetails/thumbhnailImg3.png',
    '/HomeAssets/SpareParts/ProductDetails/thumbhnailImg4.png'
  ];

  const reviews = [
    { name: 'Stephen Strange', comment: "Lorem Ipsum is simply dummy text...", rating: 5 },
    { name: 'Tony Stark', comment: "Lorem Ipsum is simply dummy text...", rating: 4 },
    { name: 'Peter Parker', comment: "Lorem Ipsum is simply dummy text...", rating: 3 },
  ];

  const similarListings = [
    { image: '/HomeAssets/SpareParts/ProductDetails/Listingimg2.png', title: 'New BMW 5-Series Bumper', description: 'Genuine BMW 5-Series Front Bumper', price: 'AED 450.00' },
    { image: '/HomeAssets/SpareParts/ProductDetails/Listingimg1.png', title: 'M-Series Front Bumper', description: 'Front bumper for M-Series with fog lights', price: 'AED 165.00' },
    { image: '/HomeAssets/SpareParts/ProductDetails/Listingimg2.png', title: 'Front Fog Light & Bracket', description: 'Front Fog Light & Bracket for M-Series', price: 'AED 70.00' },
    { image: '/HomeAssets/SpareParts/ProductDetails/Listingimg1.png', title: 'OEM H2 Bumper', description: 'New OEM H2 Bumper with all accessories', price: 'AED 380.00' },
  ];

  const partSummaryItems = [
    { icon: <FaCar />, text: 'Genuine OEM' },
    { icon: <FaCheckCircle />, text: 'Brand New' },
    { icon: <FaShieldAlt />, text: 'Warranty Included' },
    { icon: <FaCarSide />, text: 'Vehicle Fitment' },
    { icon: <FaTools />, text: 'Easy Installation' },
    { icon: <FaBoxes />, text: 'In Stock' },
    { icon: <FaTruck />, text: 'Fast Delivery' },
    { icon: <FaUserCheck />, text: 'Verified Seller' },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.breadcrumbs}>
          {breadcrumbs.map((crumb, index) => (
            <span key={index}>
              {crumb}
              {index < breadcrumbs.length - 1 && <span className={styles.separator}>/</span>}
            </span>
          ))}
        </div>
        <div className={styles.headerIcons}>
          <FaHeart className={styles.icon} />
          <FaShare className={styles.icon} />
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          {/* Product Image Gallery */}
          <section className={styles.imageGalleryContainer}>
            <div className={styles.mainImageContainer}>
              <Image
                src={activeImage}
                alt="Main product"
                width={500}
                height={500}
                className={styles.mainImage}
              />

              <button
                className={styles.prevButton}
                onClick={() => {
                  const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
                  setCurrentImageIndex(prevIndex);
                  setActiveImage(images[prevIndex]);
                }}
              >
                <FaChevronLeft />
              </button>

              <button
                className={styles.nextButton}
                onClick={() => {
                  const nextIndex = (currentImageIndex + 1) % images.length;
                  setCurrentImageIndex(nextIndex);
                  setActiveImage(images[nextIndex]);
                }}
              >
                <FaChevronRight />
              </button>

              <button className={styles.zoomButton}><FaSearchPlus /></button>
            </div>

            <div className={styles.thumbnailContainer}>
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`${styles.thumbnail} ${activeImage === img ? styles.activeThumbnail : ''}`}
                  onClick={() => {
                    setActiveImage(img);
                    setCurrentImageIndex(index);
                  }}
                >
                  <Image src={img} alt={`Thumbnail ${index + 1}`} width={80} height={80} />
                </div>
              ))}
            </div>
          </section>


          <h2 className={styles.productId}>Currently viewing product ID: {productId}</h2>
          {/* Product Details */}
          <section className={styles.productDetails}>
            <div className={styles.titlePriceRow}>
              <div className={styles.productTitleContainer}>
                <h1 className={styles.productTitle}>Genuine BMW 5-Series Front Bumper - 2023</h1>
                <div className={styles.productLocation}>
                  <FaMapMarkerAlt className={styles.locationIcon} />
                  <span>Industrial Area 11, Sharjah</span>
                </div>
              </div>
              <div className={styles.priceAndCartContainer}>
                <div className={styles.priceTag}>
                  <IoIosPricetags className={styles.priceTagIcon} />
                  <span className={styles.priceText}>AED 12,000</span>
                </div>
                <button className={styles.addToCartButton}>Add to Cart</button>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className={styles.descriptionSection}>
            <h3 className={styles.descriptionSectionTitle}>Detail Description</h3>
            <p>
              Genuine BMW front bumper, specifically for the 5-Series, model year 2023. This is an original equipment manufacturer (OEM) part, ensuring a perfect fit and finish. It is brand new and comes with a full manufacturer&apos;s warranty.
            </p>
            <p>
              This is a direct-fit replacement part. It does not include fog lights, parking sensors, or other accessories. Please check your car&apos;s VIN number for exact compatibility before purchasing.
            </p>
            <h4 className={styles.keyFeaturesTitle}>Key Features:</h4>
            <ul>
              <li>High-quality OEM part</li>
              <li>Brand new with full warranty</li>
              <li>Perfect fit for BMW 5-Series (2023)</li>
              <li>Durable construction for long-lasting performance</li>
              <li>Primed and ready for paint (unless specified painted)</li>
            </ul>
          </section>

          {/* Part Summary */}
          <section className={styles.partSummarySection}>
            <h3 className={styles.partSummaryTitle}>Part Summary Icons</h3>
            <div className={styles.partSummaryGrid}>
              {partSummaryItems.map((item, index) => (
                <div key={index} className={styles.partSummaryCard}>
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          <section className={styles.sellerDetails}>
            <h3 className={styles.sellerDetailsTitle}>Seller Details</h3>
            <div className={styles.sellerInfo}>
              <div className={styles.sellerNameRow}>
                <Image
                  src="/HomeAssets/SpareParts/ProductDetails/AutoDealImg.png"
                  alt="Seller"
                  width={50}
                  height={50}
                  className={styles.sellerLogo}
                />
                <span>Al Madeena Auto Parts</span>
              </div>

              <div className={styles.ratingStars}>
                <FaStar /><FaStar /><FaStar /><FaStar /><IoIosStarHalf />
              </div>

              <div className={styles.sellerLocation}>
                <FaMapMarkerAlt className={styles.sellerLocationIcon} />
                <span className={styles.sellerLabel}>Location:</span> Industrial Area 11, Sharjah
              </div>

              <div className={styles.sellerType}>
                <FaUserCheck className={styles.sellerTypeIcon} />
                <span className={styles.sellerLabel}>Status:</span>
                <span className={styles.verifiedStatus}>Verified Garage</span>
              </div>
            </div>

            <div className={styles.contactOptions}>
              <button className={styles.callButton}><FaPhone /> Call</button>
              <button className={styles.whatsappButton}><FaWhatsapp /> WhatsApp</button>
            </div>
          </section>

          <section className={styles.compatibilityForm}>
            <h3 className={styles.compatibilityFormTitle}>Is This Part Compatible ?</h3>
            <p className={styles.vinText}>Enter your VIN to confirm if this part fits your vehicle.</p>
            <input type="text" placeholder="Enter VIN Number" className={styles.vinInput} />
            <button className={styles.checkButton}>Check</button>
          </section>
        </div>
      </div>

      {/* Reviews Section */}
      <section className={styles.reviewsSection}>
        <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
        <div className={styles.reviewsGrid}>
          {reviews.map((review, index) => (
            <div key={index} className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <div className={styles.reviewUserInfo}>
                  {/* Customer avatar */}
                  <div className={styles.reviewAvatar}>
                    <Image
                      src="/HomeAssets/SpareParts/ProductDetails/ReviewImg.jpg"
                      alt={review.name}
                      width={60}
                      height={60}
                      className={styles.avatarImage}
                    />
                  </div>

                  {/* Rating placeholder */}
                  <div className={styles.reviewRating}></div>

                  {/* Styled Loved It! */}
                  <div
                    className={styles.highlightReview}
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      color: "black",
                    }}
                  >
                    Loved The Product !
                  </div>
                </div>
              </div>

              <p className={styles.reviewComment}>{review.comment}</p>

              <div className={styles.reviewFooter}>
                <span className={styles.reviewerName}>{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Review Section */}
      <section className={styles.addReviewSection}>
        <textarea
          className={styles.reviewTextarea}
          placeholder="Add Review"
        ></textarea>
        <div className={styles.submitContainer}>
          <button className={styles.submitButton}>Submit</button>
        </div>
      </section>

      {/* Similar Listings Section */}
      <section className={styles.similarListingsSection}>
        <h2 className={styles.similarListingsTitle}>Similar Listings</h2>
        <div className={styles.listingsGrid}>
          {similarListings.map((listing, index) => {
            let imageSrc = listing.image || "/HomeAssets/SpareParts/ProductDetails/Listingimg2.png";

            // Custom image for card 1 and card 4
            if (index === 0) {
              imageSrc = "/HomeAssets/SpareParts/ProductDetails/Listingimg2.png";
            } else if (index === 3) {
              imageSrc = "/HomeAssets/SpareParts/ProductDetails/Listingimg1.png";
            }

            return (
              <div key={index} className={styles.listingCard}>
                {/* Image */}
                <div className={styles.listingImageContainer}>
                  <Image
                    src={imageSrc}
                    alt={listing.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className={styles.listingImage}
                  />
                </div>

                {/* Ratings and reviews */}
                <div className={styles.listingRatingRow}>
                  <div className={styles.ratingStars}>
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={styles.starIcon} />
                    ))}
                  </div>
                  <span className={styles.reviewCount}>(23)</span>
                </div>

                {/* Title */}
                <h3 className={styles.listingTitle}>{listing.title}</h3>

                {/* Price details */}
                <div className={styles.priceRow}>
                  <span className={styles.oldPrice}>AED 500.00</span>
                  <span className={styles.discountBadge}>10% OFF</span>
                </div>

                {/* Footer */}
                <div className={styles.listingFooter}>
                  <span className={styles.listingPrice}>{listing.price}</span>
                  <button className={styles.arrowButton}>
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* Empty big box below Similar Listings */}
      <div
        style={{
          width: "100%",
          height: "300px",
          backgroundColor: "#fff",
          borderRadius: "10px",
          border: "1px solid #ccc",
          marginTop: "40px",
          marginBottom: "60px"
        }}
      ></div>

    </div>
  );
};

export default ProductDetails;
