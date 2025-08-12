"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useRegistrationStore from "@/store/registrationStore";
import { HiOutlineUpload } from "react-icons/hi";

import style from "./stepUploadDocuments.module.css";
import ProgressBar from "../ProgessBar/ProgressBar";

const StepUploadDocuments = ({ type, heading, subHeading, fields = [], submitLabel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [fileNames, setFileNames] = useState({});

  const saveStepData = useRegistrationStore((state) => state.saveStepData);
  const nextStep = useRegistrationStore((state) => state.nextStep);
  const currentStep = useRegistrationStore((state) => state.currentStep);
  const totalSteps = useRegistrationStore((state) => state.totalSteps);
  const getFormData = useRegistrationStore((state) => state.getFormData);

  const handleFormSubmit = (data) => {
    const formattedData = {};

    // Standardize keys to camelCase
    Object.keys(data).forEach((key) => {
      const normalizedKey =
        key.charAt(0).toLowerCase() + key.slice(1).replace(/\s+/g, "");
      formattedData[normalizedKey] = data[key];
    });

    // Handle file inputs separately
    fields.forEach((field) => {
      const normalizedKey =
        field.name.charAt(0).toLowerCase() + field.name.slice(1).replace(/\s+/g, "");
      if (field.type === "file" && data[field.name]?.[0]) {
        formattedData[normalizedKey] = data[field.name][0];
      }
    });

    // Save step data
    saveStepData(type, formattedData);

    // Check if this is the second-last step
    if (currentStep === totalSteps - 1) {
      const allData = getFormData(type);
      console.log("🚀 Clean form data:", allData);
    }

    nextStep();
  };


  const handleFileChange = (e, fieldName) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileNames((prev) => ({
        ...prev,
        [fieldName]: file.name
      }));
    }
  };

  return (
    <div className={style.container}>
      {heading && <h1 className={style.mainHeading}>{heading}</h1>}
      <ProgressBar />

      {subHeading && <p className={style.subHeading}>{subHeading}</p>}

      <form onSubmit={handleSubmit(handleFormSubmit)} className={style.form}>
        {fields.map((field, idx) => (
          <div
            key={idx}
            className={`${style.inputGroup} ${field.type === "checkbox" ? style.checkboxGroup : ""}`}
            style={field.type === "checkbox" ? { alignItems: "center", flexDirection: "row" } : {}}
          >
            {field.type === "checkbox" ? (
              <>
                <input
                  type="checkbox"
                  {...register(field.name, field.validation || {})}
                  className={style.checkbox}
                />
                <label className={style.checkboxLabel}>{field.label}</label>
              </>
            ) : (
              <>
                <label className={style.label}>{field.label}</label>

                {field.type === "select" ? (
                  <select
                    className={style.select}
                    {...register(field.name, field.validation || {})}
                  >
                    <option value="">Select...</option>
                    {field.options?.map((opt, i) => (
                      <option key={i} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "file" ? (
                  <div className={style.fileInputWrapper}>
                    <input
                      type="file"
                      accept={field.accept || undefined}
                      {...register(field.name, field.validation || {})}
                      className={style.fileInput}
                      onChange={(e) => handleFileChange(e, field.name)}
                    />
                    <span className={style.fileName}>
                      {fileNames[field.name] || ""}
                    </span>
                    <HiOutlineUpload className={style.fileIcon} />
                  </div>
                ) : (
                  <input
                    type={field.type || "text"}
                    accept={field.accept || undefined}
                    {...register(field.name, field.validation || {})}
                  />
                )}
              </>
            )}

            {errors[field.name] && (
              <span className={style.error}>{errors[field.name]?.message}</span>
            )}
          </div>
        ))}

        <button type="submit" className={style.submitBtn}>
          {submitLabel || "Next"}
        </button>
      </form>
    </div>
  );
};

export default StepUploadDocuments;
