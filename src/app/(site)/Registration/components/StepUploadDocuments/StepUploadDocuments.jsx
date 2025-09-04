"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useRegistrationStore from "@/store/registrationStore";
import { HiOutlineUpload } from "react-icons/hi";

import style from "./stepUploadDocuments.module.css";
import ProgressBar from "../ProgessBar/ProgressBar";

const MAX_FILES = 6;

const StepUploadDocuments = ({ type, heading, subHeading, fields = [], submitLabel }) => {
  const { register, handleSubmit, formState: { errors }, setError, clearErrors } = useForm();
  const [fileNames, setFileNames] = useState({});
  const [fileCounts, setFileCounts] = useState({});
  const [warnings, setWarnings] = useState({});

  const saveStepData = useRegistrationStore((state) => state.saveStepData);
  const nextStep = useRegistrationStore((state) => state.nextStep);
  const currentStep = useRegistrationStore((state) => state.currentStep);
  const totalSteps = useRegistrationStore((state) => state.totalSteps);
  const getFormData = useRegistrationStore((state) => state.getFormData);

  const handleFormSubmit = (data) => {
    const formattedData = {};

    Object.keys(data).forEach((key) => {
      const normalizedKey =
        key.charAt(0).toLowerCase() + key.slice(1).replace(/\s+/g, "");
      formattedData[normalizedKey] = data[key];
    });

    fields.forEach((field) => {
      const normalizedKey =
        field.name.charAt(0).toLowerCase() + field.name.slice(1).replace(/\s+/g, "");
      if (field.type === "file" && data[field.name]) {
        if (field.multiple) {
          formattedData[normalizedKey] = Array.from(data[field.name]);
        } else {
          formattedData[normalizedKey] = data[field.name][0];
        }
      }
    });

    saveStepData(type, formattedData);

    if (currentStep === totalSteps - 1) {
      const allData = getFormData(type);
      console.log("🚀 Clean form data:", allData);
    }

    nextStep();
  };

  const handleFileChange = (e, fieldName, isMultiple) => {
    if (isMultiple) {
      const files = e.target.files;
      if (files && files.length > 0) {
        // Limit to MAX_FILES
        if (files.length > MAX_FILES) {
          setWarnings((prev) => ({
            ...prev,
            [fieldName]: `You can upload up to ${MAX_FILES} images only.`,
          }));
          setFileNames((prev) => ({
            ...prev,
            [fieldName]: Array.from(files).slice(0, MAX_FILES).map(f => f.name).join(", "),
          }));
          setFileCounts((prev) => ({ ...prev, [fieldName]: MAX_FILES }));
          // Reset input files to limited selection
          e.target.value = "";
          return;
        } else {
          setWarnings((prev) => ({ ...prev, [fieldName]: "" }));
          setFileNames((prev) => ({
            ...prev,
            [fieldName]: Array.from(files).map(f => f.name).join(", "),
          }));
          setFileCounts((prev) => ({ ...prev, [fieldName]: files.length }));
        }
      } else {
        setWarnings((prev) => ({ ...prev, [fieldName]: "" }));
        setFileNames((prev) => ({ ...prev, [fieldName]: "" }));
        setFileCounts((prev) => ({ ...prev, [fieldName]: 0 }));
      }
    } else {
      const file = e.target.files?.[0];
      if (file) {
        setFileNames((prev) => ({
          ...prev,
          [fieldName]: file.name,
        }));
        setFileCounts((prev) => ({ ...prev, [fieldName]: 1 }));
        setWarnings((prev) => ({ ...prev, [fieldName]: "" }));
      }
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
                  <>
                    <div className={style.fileInputWrapper}>
                      <input
                        type="file"
                        accept={field.accept || undefined}
                        {...register(field.name, field.validation || {})}
                        className={style.fileInput}
                        multiple={field.multiple || false}
                        onChange={(e) => handleFileChange(e, field.name, field.multiple)}
                      />
                      <span className={style.fileName}>
                        {fileNames[field.name] || ""}
                      </span>
                      <HiOutlineUpload className={style.fileIcon} />
                    </div>

                    {field.multiple && (
                      <small
                        className={style.note}
                        style={{ color: warnings[field.name] ? "red" : "#555", fontSize: "0.9rem", marginTop: "4px" }}
                      >
                        {warnings[field.name] || `You can upload up to ${MAX_FILES} images.`}
                      </small>
                    )}

                    {/* Show count if any files selected */}
                    {fileCounts[field.name] > 0 && (
                      <small style={{ fontSize: "0.9rem", marginTop: "2px" }}>
                        {fileCounts[field.name]} image{fileCounts[field.name] > 1 ? "s" : ""} selected
                      </small>
                    )}
                  </>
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
