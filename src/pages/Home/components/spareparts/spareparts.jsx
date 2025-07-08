import React, { useState } from "react";
import styles from "./Spareparts.module.css";
import { ArrowUpRight } from "lucide-react";
import part1 from "./assets/part1.png";
import part2 from "./assets/part2.webp";
import part3 from "./assets/part3.webp";
import part4 from "./assets/part4.webp";
import part5 from "./assets/part5.webp";
import part6 from "./assets/part6.webp";
import part7 from "./assets/part7.webp";
import part8 from "./assets/part8.webp";
import part9 from "./assets/part9.webp";

const SpareParts = () => {
  // Sample product data
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Coolant Red 1.5L",
      price: 30.1,
      image: part1,
      quantity: 0,
    },
    {
      id: 2,
      name: "Drive Belt / 6PK1613",
      price: 57.75,
      image: part2,
      quantity: 0,
    },
    {
      id: 3,
      name: "ENG Mounting",
      price: 78.75,
      image: part3,
      quantity: 0,
    },
    {
      id: 4,
      name: "Engine Battery",
      price: 1127.18,
      image: part4,
      quantity: 0,
    },
    {
      id: 5,
      name: "AC Compressor",
      price: 808.5,
      image: part5,
      quantity: 0,
    },
    {
      id: 6,
      name: "Alternator",
      price: 8203.12,
      image: part6,
      quantity: 0,
    },
    {
      id: 7,
      name: "Brake Pad FR",
      price: 262.5,
      image: part7,
      quantity: 0,
    },
    {
      id: 8,
      name: "Stabilizer Bar Bush",
      price: 68.25,
      image: part8,
      quantity: 0,
    },
    {
      id: 9,
      name: "Brake Pad RR",
      price: 141.75,
      image: part9,
      quantity: 0,
    },
  ]);

  // Function to handle quantity changes
  const handleQuantityChange = (id, change) => {
    setProducts(
      products.map((product) => {
        if (product.id === id) {
          const newQuantity = Math.max(0, product.quantity + change);
          return { ...product, quantity: newQuantity };
        }
        return product;
      })
    );
  };

  return (
    <div className={styles['spare-parts-container']}>
      <div className={styles['container-fluid']}>
        <div className={styles['row']}>
          <div className={styles['col-12']}>
            <h1 className={`${styles['section-title-mobile']} d-md-none`}>
              Most Demanded{" "}
              <span className={styles['highlight-mobile']}>Spare-Parts</span>
            </h1>
          </div>
        </div>
        
        {/* desktop spare parts */}
        <div className={styles['container-gaps']} >
          {/* First row of products */}
          <div className={styles['row']}>
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className={styles['col-4']}>
                <div className={styles['product-card']}>
                  <div className={styles['product-content']}>
                    <div className={styles['product-image-container']}>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className={styles['product-image']}
                      />
                    </div>
                    <div className={styles['product-details']}>
                      <h5 className={styles['product-name']}>{product.name}</h5>
                      <p className={styles['product-price']}>
                        {product.price.toFixed(2)} AED
                      </p>
                      <div className={styles['quantity-control']}>
                        <button
                          className={`${styles['quantity-btn']} ${styles['minus']}`}
                          onClick={() => handleQuantityChange(product.id, -1)}
                          disabled={product.quantity === 0}
                        >
                          -
                        </button>
                        <span className={styles['quantity']}>{product.quantity}</span>
                        <button
                          className={`${styles['quantity-btn']} ${styles['plus']}`}
                          onClick={() => handleQuantityChange(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second row with title section and vertical cards */}
          <div className={styles['row']}>
            <div className={styles['col-4']}>
              <div className={styles['title-section']}>
                <h1 className={styles['section-title']}>
                  Most Demanded <span className={styles['highlight']}>Spare-Parts</span>
                </h1>
                <button className={styles['view-all-btn']}>
                  View All <ArrowUpRight />
                </button>
              </div>
            </div>

            <div className={styles['col-8']}>
              <div className={styles['row']}>
                {products.slice(3, 6).map((product) => (
                  <div key={product.id} className={styles['col-4']}>
                    <div className={styles['product-card-vertical']}>
                      <div className={styles['product-image-container-vertical']}>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className={styles['product-image']}
                        />
                      </div>
                      <div className={styles['product-details-vertical']}>
                        <h5 className={styles['product-name']}>{product.name}</h5>
                        <p className={styles['product-price']}>
                          {product.price.toFixed(2)} AED
                        </p>
                        <div className={styles['quantity-control']}>
                          <button
                            className={`${styles['quantity-btn']} ${styles['minus']}`}
                            onClick={() => handleQuantityChange(product.id, -1)}
                            disabled={product.quantity === 0}
                          >
                            -
                          </button>
                          <span className={styles['quantity']}>{product.quantity}</span>
                          <button
                            className={`${styles['quantity-btn']} ${styles['plus']}`}
                            onClick={() => handleQuantityChange(product.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Third row of products */}
          <div className={styles['row']}>
            {products.slice(6, 9).map((product) => (
              <div key={product.id} className={styles['col-4']}>
                <div className={styles['product-card']}>
                  <div className={styles['product-content']}>
                    <div className={styles['product-image-container']}>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className={styles['product-image']}
                      />
                    </div>
                    <div className={styles['product-details']}>
                      <h5 className={styles['product-name']}>{product.name}</h5>
                      <p className={styles['product-price']}>
                        {product.price.toFixed(2)} AED
                      </p>
                      <div className={styles['quantity-control']}>
                        <button
                          className={`${styles['quantity-btn']} ${styles['minus']}`}
                          onClick={() => handleQuantityChange(product.id, -1)}
                          disabled={product.quantity === 0}
                        >
                          -
                        </button>
                        <span className={styles['quantity']}>{product.quantity}</span>
                        <button
                          className={`${styles['quantity-btn']} ${styles['plus']}`}
                          onClick={() => handleQuantityChange(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* mobile spare-parts */}
        <div className="d-md-none">
          <div className={styles['mobile-grid']}>
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`${styles['mobile-card']} ${index === products.length - 1 ? styles['last-card-center'] : ''}`}
              >
                <div className={styles['product-card']}>
                  <div className={styles['product-content-mobile']}>
                    <div className={styles['product-image-container-mobile']}>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className={styles['product-image']}
                      />
                    </div>
                    <div className={styles['product-details-mobile']}>
                      <h5 className={styles['product-name']}>{product.name}</h5>
                      <p className={styles['product-price']}>
                        {product.price.toFixed(2)} AED
                      </p>
                      <div className={styles['quantity-control']}>
                        <button
                          className={`${styles['quantity-btn']} ${styles['minus']}`}
                          onClick={() => handleQuantityChange(product.id, -1)}
                          disabled={product.quantity === 0}
                        >
                          -
                        </button>
                        <span className={styles['quantity']}>{product.quantity}</span>
                        <button
                          className={`${styles['quantity-btn']} ${styles['plus']}`}
                          onClick={() => handleQuantityChange(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles['mobile-button-container']}>
            <button className={styles['view-all-btn-mobile']}>
              View All 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpareParts;