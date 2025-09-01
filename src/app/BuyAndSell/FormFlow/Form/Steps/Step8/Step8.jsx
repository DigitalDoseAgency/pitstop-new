import React, { useEffect } from "react";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import { FaCar, FaTachometerAlt } from "react-icons/fa";
import { BiBarChart } from "react-icons/bi";
import style from "./step8.module.css";

const Step8 = () => {
  const {
    selectedBrand,
    selectedModel,
    selectedVariant,
    selectedYear,
    regState,
    kmsDriven,
    location,
  } = useEvaluateVehicleStore();

  // ⚡ Log store values individually for precise debugging
  useEffect(() => {
    console.group("Step8 Vehicle Details");
    console.log("Brand:", selectedBrand);
    console.log("Model:", selectedModel);
    console.log("Variant:", selectedVariant);
    console.log("Year:", selectedYear);
    console.log("RegState:", regState);
    console.log("KmsDriven:", kmsDriven);
    console.log("Location:", location);
    console.groupEnd();

    const estimatedPrice = {
      min: "AED 27,99,980",
      max: "AED 1,29,99,999",
    };
    console.log("Estimated Price:", estimatedPrice);
  }, [selectedBrand, selectedModel, selectedVariant, selectedYear, regState, kmsDriven, location]);

  const estimatedPrice = {
    min: "AED 27,99,980",
    max: "AED 1,29,99,999",
  };

  return (
    <div className={style.wrapper}>
      {/* Vehicle summary card */}
      <div className={style.summaryCard}>
        <div className={style.topRow}>
          <img
            src={`/brands/${selectedBrand?.toLowerCase() || "default"}.png`}
            alt={selectedBrand || "Brand"}
            className={style.brandLogo}
          />
          <div>
            <h3 className={style.vehicleTitle}>
              {selectedBrand || "Brand"}, {selectedVariant || "Variant"}
            </h3>
            <p className={style.vehicleMeta}>
              {selectedYear || "Year"} | {selectedModel || "Model"} | {regState || "RegState"}
            </p>
          </div>
        </div>

        <div className={style.imageBox}>
          <img
            src="/car-placeholder.png"
            alt="Car Preview"
            className={style.carImage}
          />
        </div>

        <div className={style.priceBox}>
          <span className={style.priceRange}>
            ( {estimatedPrice.max} – {estimatedPrice.min} )
          </span>
          <p className={style.priceNote}>
            Get Final price after inspection
          </p>
        </div>
      </div>

      {/* Calculation Info */}
      <div className={style.calcWrapper}>
        <h3 className={style.calcHeading}>How did we calculate this price?</h3>
        <div className={style.calcGrid}>
          <div className={style.calcItem}>
            <BiBarChart className={style.calcIcon} />
            <span>Market Price</span>
          </div>
          <div className={style.calcItem}>
            <FaTachometerAlt className={style.calcIcon} />
            <span>Kilometer Driven</span>
          </div>
          <div className={style.calcItem}>
            <FaCar className={style.calcIcon} />
            <span>Car age</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step8;
