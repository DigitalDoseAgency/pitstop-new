// components/Registration/StepOne.jsx
import React from "react";
import { useForm } from "react-hook-form";

const StepOne = ({ heading, extraFields = [], onSubmit, submitLabel }) => {
  const { register, handleSubmit } = useForm();

  return (
    <div>
      <h2>{heading}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Common Fields */}
        <input {...register("name")} placeholder="Name / Business Name" />
        <input {...register("email")} placeholder="Email" type="email" />
        <input {...register("mobile")} placeholder="Mobile Number" />
        <input {...register("otp")} placeholder="Resend OTP (09:24)" />
        <input {...register("password")} placeholder="Password" type="password" />

        {/* Extra Fields */}
        {extraFields.map(({ name, placeholder, type = "text" }) => (
          <input key={name} {...register(name)} placeholder={placeholder} type={type} />
        ))}

        <button type="submit">{submitLabel}</button>
      </form>
    </div>
  );
};

export default StepOne;
