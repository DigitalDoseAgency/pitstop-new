'use client';

import React from "react";
import style from "./stepTwo.module.css";
import useRegistrationStore from "@/store/registrationStore";


const options = [
  "Buy Car / Bike / Spare Part",
  "Rent Car / Bike",
  "Recover/Tow services",
  "Sell My Vehicle or Spare Parts",
  "Find Garages"
];

const StepTwo = () => {
  const registrationType = useRegistrationStore((state) => state.registrationType);
  const formData = useRegistrationStore((state) => state.getFormData(registrationType));
  const saveStepData = useRegistrationStore((state) => state.saveStepData);
  const nextStep = useRegistrationStore((state) => state.nextStep);

  const toggleOption = (option) => {
    let updatedServices = [];
    if (formData.services.includes(option)) {
      updatedServices = formData.services.filter((item) => item !== option);
    } else {
      updatedServices = [...formData.services, option];
    }
    saveStepData(registrationType, { services: updatedServices });
  };

  return (
    <div className={style.container}>
      <h2 className={style.heading}>What do you want to do</h2>
      <div className={style.options}>
        {options.map((option, idx) => (
          <button
            key={idx}
            type="button"
            className={`${style.option} ${formData.services.includes(option) ? style.selected : ""}`}
            onClick={() => toggleOption(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <button
        className={style.continueBtn}
        onClick={nextStep}
        disabled={formData.services.length === 0} // Optional: require at least one selection
      >
        Continue
      </button>
    </div>
  );
};

export default StepTwo;
