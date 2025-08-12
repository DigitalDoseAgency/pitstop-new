"use client";
import React, { useState } from "react";
import style from "./stepTwo.module.css";
import useRegistrationStore from "@/store/registrationStore";
import ProgressBar from "../ProgessBar/ProgressBar";

const StepTwo = ({ heading, subHeading, options = [], submitLabel }) => {
  const registrationType = useRegistrationStore(state => state.registrationType);
  const saveStepData = useRegistrationStore(state => state.saveStepData);
  const nextStep = useRegistrationStore(state => state.nextStep);

  const formData = useRegistrationStore(state => state.getFormData(registrationType));
  const [selectedOptions, setSelectedOptions] = useState(formData?.services || []);

  const toggleOption = (option) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveStepData(registrationType, { ...formData, services: selectedOptions });
    nextStep();
  };

  return (
    <div className={style.container}>
      {heading && <h1 className={style.mainHeading}>{heading}</h1>}
      <ProgressBar />
      {subHeading && <p className={style.subHeading}>{subHeading}</p>}

      <form onSubmit={handleSubmit} className={style.form}>
        <div className={style.optionsGrid}>
          {options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              className={`${style.optionBtn} ${
                selectedOptions.includes(opt.value) ? style.selected : ""
              }`}
              onClick={() => toggleOption(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button type="submit" className={style.submitBtn}>
          {submitLabel || "Next"}
        </button>
      </form>
    </div>
  );
};

export default StepTwo;
