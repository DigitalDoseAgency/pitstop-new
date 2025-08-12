'use client';
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import style from './stepOne.module.css';
import useRegistrationStore from "@/store/registrationStore";
import ProgressBar from "../ProgessBar/ProgressBar";

const StepOne = ({ heading, subHeading, fields = [], submitLabel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const registrationType = useRegistrationStore(state => state.registrationType);
  const saveStepData = useRegistrationStore(state => state.saveStepData);
  const nextStep = useRegistrationStore(state => state.nextStep);

  const { otpRequested, otpVerified, otp, timer } = useRegistrationStore(state => state.otpState);
  const requestOtp = useRegistrationStore(state => state.requestOtp);
  const setOtp = useRegistrationStore(state => state.setOtp);
  const verifyOtp = useRegistrationStore(state => state.verifyOtp);

  const [showVerifiedPopup, setShowVerifiedPopup] = useState(false);

  const handleFormSubmit = async (data) => {
    if (!otpRequested) {
      requestOtp();
      saveStepData(registrationType, data);
      return;
    }

    if (!otpVerified) {
      const valid = await verifyOtp();
      if (!valid) {
        alert("Invalid OTP");
        return;
      }
      setShowVerifiedPopup(true);
      setTimeout(() => {
        setShowVerifiedPopup(false);
        saveStepData(registrationType, { ...data, otp });
        nextStep();
      }, 2000);
      return;
    }

    saveStepData(registrationType, { ...data, otp });
    nextStep();
  };

  return (
    <div className={style.container}>

      {heading && <h1 className={style.mainHeading}>{heading}</h1>}
      <ProgressBar />
      {subHeading && <p className={style.subHeading}>{subHeading}</p>}

      <form onSubmit={handleSubmit(handleFormSubmit)} className={style.form}>
        {fields.map((field, idx) => (
          <div className={style.inputGroup} key={idx}>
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
            ) : (
              <input
                type={field.type || "text"}
                {...register(field.name, field.validation || {})}
              />
            )}

            {errors[field.name] && (
              <span className={style.error}>{errors[field.name]?.message}</span>
            )}
          </div>
        ))}


        {otpRequested && (
          <div className={style.inputGroup}>
            <label className={style.label}>OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <div className={style.timer}>
              {timer > 0 ? `Resend OTP in ${timer}s` : (
                <button type="button" onClick={() => requestOtp()}>
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        )}

        <button type="submit" className={style.submitBtn}>
          {!otpRequested ? "Get OTP" : (otpVerified ? (submitLabel || "Next") : "Verify OTP")}
        </button>
      </form>

      <AnimatePresence>
        {showVerifiedPopup && (
          <motion.div
            className={style.otpPopup}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            ✅ OTP Verified!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StepOne;
