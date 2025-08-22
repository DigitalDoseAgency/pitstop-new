import React from "react";
import styles from "./Reviews.module.css";

const reviews = [
  {
    name: "Emma Johnson",
    text: "Capable has truly transformed my social life. I've connected with amazing people and discovered new interests. Highly recommended!",
    img: "/ServicesAssets/Profile/reviews/emma.png",
  },
  {
    name: "John Doe",
    text: "The intuitive design and smart features of Capable made it easy to find meaningful connections. It's become my go-to app.",
    img: "/ServicesAssets/Profile/reviews/john.png",
  },
  {
    name: "Emily Johnson",
    text: "I love how Capable helps me stay in touch with friends and meet new people. The app is user-friendly and effective.",
    img: "/ServicesAssets/Profile/reviews/emily.png",
  },
  {
    name: "Michael Smith",
    text: "With Capable, building my network and maintaining connections has never been easier. The interface makes it so much easier.",
    img: "/ServicesAssets/Profile/reviews/michael.png",
  },
];

const Reviews = () => {
  return (
    <div className={styles.reviewsSection}>
      <h2 className={styles.title}>
        Garage <span>Reviews</span>
      </h2>

      <div className={styles.cardsWrapper}>
        {reviews.map((review, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.profile}>
              <img src={review.img} alt={review.name} />
              <div>
                <h3>{review.name}</h3>
                <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              </div>
            </div>
            <p className={styles.text}>{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
