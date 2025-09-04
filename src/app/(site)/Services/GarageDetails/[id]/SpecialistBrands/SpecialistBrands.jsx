import React from "react";
import styles from "./SpecialistBrands.module.css";

const brands = [
  { img: "/ServicesAssets/Profile/Logo/bugatti.png", name: "Bugatti" },
  { img: "/ServicesAssets/Profile/Logo/bmw.png", name: "BMW" },
  { img: "/ServicesAssets/Profile/Logo/mercedes.png", name: "Mercedes" },
  { img: "/ServicesAssets/Profile/Logo/rollsroyce.png", name: "Rolls Royce" },
  { img: "/ServicesAssets/Profile/Logo/bmw.png", name: "BMW" },
  { img: "/ServicesAssets/Profile/Logo/toyota.png", name: "Toyota" },
  { img: "/ServicesAssets/Profile/Logo/landrover.png", name: "Land Rover" },
  { img: "/ServicesAssets/Profile/Logo/lamborghini.png", name: "Lamborghini" },
  { img: "/ServicesAssets/Profile/Logo/ford.png", name: "Ford" },
  { img: "/ServicesAssets/Profile/Logo/porsche.png", name: "Porsche" },
  { img: "/ServicesAssets/Profile/Logo/ferrari.png", name: "Ferrari" },
  { img: "/ServicesAssets/Profile/Logo/honda.png", name: "Honda" },
  { img: "/ServicesAssets/Profile/Logo/mitsubishi.png", name: "Mitsubishi" },
  { img: "/ServicesAssets/Profile/Logo/astonmartin.png", name: "Aston Martin" },
];

const SpecialistBrands = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>
        We are <span className={styles.highlight}>Specialist</span> of
      </h2>
      <div className={styles.brandsGrid}>
        {brands.map((brand, index) => (
          <div key={index} className={styles.brandCard}>
            <img src={brand.img} alt={brand.name} className={styles.brandImage} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecialistBrands;
