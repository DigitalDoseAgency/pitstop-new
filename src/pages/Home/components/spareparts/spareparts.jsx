import React, { useState } from "react";
import "./spareParts.css";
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
    <div className="spare-parts-container">
      <div className="container-fluid px-3 px-md-5">
        <div className="row">
          <div className="col-12 mb-4">
            <h1 className="section-title-mobile my-2 d-md-none">
              Most Demanded{" "}
              <span className="highlight-mobile">Spare-Parts</span>
            </h1>
          </div>
        </div>
        {/* desktop spare parts */}
        <div className="d-none d-md-block">
          {/* First row of products (desktop: 3 columns, mobile: 1 column) */}
          <div className="row mb-4 g-3 g-md-4 ">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="col-12 col-md-4 mb-3 mb-md-0">
                <div className="product-card">
                  <div className="d-flex align-items-center flex-column flex-md-row">
                    <div className="product-image-container">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="product-image"
                      />
                    </div>
                    <div className="product-details">
                      <h5 className="product-name">{product.name}</h5>
                      <p className="product-price">
                        {product.price.toFixed(2)} AED
                      </p>
                      <div className="quantity-control">
                        <button
                          className="quantity-btn minus"
                          onClick={() => handleQuantityChange(product.id, -1)}
                          disabled={product.quantity === 0}
                        >
                          -
                        </button>
                        <span className="quantity">{product.quantity}</span>
                        <button
                          className="quantity-btn plus"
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

          {/* Second row with wider title section (4 columns) and narrower vertical cards (8 columns divided into 3 equal parts) */}
          <div className="row mb-4 g-3 g-md-4">
            <div className="col-md-4 d-none d-md-block">
              <div className="title-section">
                <h1 className="section-title my-4">
                  Most Demanded <span className="highlight">Spare-Parts</span>
                </h1>
                <button className="view-all-btn">
                  View All <ArrowUpRight />
                </button>
              </div>
            </div>

            {/* Container for the 3 vertical cards that takes up 8 columns */}
            <div className="col-md-8">
              <div className="row g-3 g-md-4">
                {products.slice(3, 6).map((product) => (
                  <div
                    key={product.id}
                    className="col-12 col-md-4 mb-3 mb-md-0"
                  >
                    <div className="product-card-vertical">
                      <div className="product-image-container-vertical">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="product-image"
                        />
                      </div>
                      <div className="product-details-vertical">
                        <h5 className="product-name">{product.name}</h5>
                        <p className="product-price">
                          {product.price.toFixed(2)} AED
                        </p>
                        <div className="quantity-control">
                          <button
                            className="quantity-btn minus"
                            onClick={() => handleQuantityChange(product.id, -1)}
                            disabled={product.quantity === 0}
                          >
                            -
                          </button>
                          <span className="quantity">{product.quantity}</span>
                          <button
                            className="quantity-btn plus"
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

          {/* Third row of products (desktop: 3 columns, mobile: 1 column) */}
          <div className="row mb-4 g-3 g-md-4">
            {products.slice(6, 9).map((product) => (
              <div key={product.id} className="col-12 col-md-4 mb-3 mb-md-0">
                <div className="product-card">
                  <div className="d-flex align-items-center flex-column flex-md-row">
                    <div className="product-image-container">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="product-image"
                      />
                    </div>
                    <div className="product-details">
                      <h5 className="product-name">{product.name}</h5>
                      <p className="product-price">
                        {product.price.toFixed(2)} AED
                      </p>
                      <div className="quantity-control">
                        <button
                          className="quantity-btn minus"
                          onClick={() => handleQuantityChange(product.id, -1)}
                          disabled={product.quantity === 0}
                        >
                          -
                        </button>
                        <span className="quantity">{product.quantity}</span>
                        <button
                          className="quantity-btn plus"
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
        {/* mobile spare-parts  */}

        <div className="row g-3 g-md-4 d-md-none">
  {products.map((product, index) => (
    <div
      key={product.id}
      className={`col-6 mb-3 ${index === products.length - 1 ? 'last-card-center' : ''}`}
    >
      <div className="product-card">
        <div className="d-flex align-items-center flex-column">
          <div className="product-image-container">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="product-image"
            />
          </div>
          <div className="product-details">
            <h5 className="product-name">{product.name}</h5>
            <p className="product-price">
              {product.price.toFixed(2)} AED
            </p>
            <div className="quantity-control">
              <button
                className="quantity-btn minus"
                onClick={() => handleQuantityChange(product.id, -1)}
                disabled={product.quantity === 0}
              >
                -
              </button>
              <span className="quantity">{product.quantity}</span>
              <button
                className="quantity-btn plus"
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

        <div className="row">
          <div className="col-12 text-center">
            <button className="view-all-btn d-md-none">
              View All 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpareParts;
