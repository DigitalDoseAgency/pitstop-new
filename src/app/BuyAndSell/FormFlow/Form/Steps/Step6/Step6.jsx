import React, { useEffect } from "react";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";
import style from "./step6.module.css";

const Step6 = () => {
  const { kmsDriven, setKmsDriven, goNext } = useEvaluateVehicleStore();

  // ⚡ Log store value on render
  console.log("Step6 render: kmsDriven =", kmsDriven);

  // ✅ Define options inside component (not store)
  const kmsOptions = [
    "Up to 10,000 km",
    "Up to 20,000 km",
    "Up to 40,000 km",
    "Up to 60,000 km",
    "Up to 80,000 km",
    "Up to 1,00,000 km",
    "1,00,001 - 1,50,000 km",
    "1,50,001 - 2,00,000 km",
    "2,00,001+ km",
  ];

  const handleSelect = (kms) => {
    setKmsDriven(kms);
    console.log("Step6 setKmsDriven:", kms);
    goNext(); // auto move to next step
  };

  return (
    <div className={style.wrapper}>
      <h3 className={style.heading}>Kilometers Driven</h3>

      <div className={style.optionsList}>
        {kmsOptions.map((kms, idx) => (
          <div
            key={idx}
            className={`${style.optionItem} ${
              kmsDriven === kms ? style.active : ""
            }`}
            onClick={() => handleSelect(kms)}
          >
            {kms}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Step6;
