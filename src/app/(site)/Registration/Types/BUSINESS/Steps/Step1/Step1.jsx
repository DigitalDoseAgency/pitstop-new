import React from "react";
import StepOne from "../../../../components/StepOne/StepOne";

const Step1 = () => {
  return (
    <>
      <StepOne
        heading="ACCOUNT SETUP"
        subHeading="Let’s create your Pitstop account."
        fields={[
          { name: "BusinessName", label: "Business Name", validation: { required: "Business Name is required" } },
          { name: "ContactPersonName", label: "Contact Person Name", validation: { required: "Contact Person Name is required" } },
          { name: "BusinessEmail", type: "email", label: "Business Email", validation: { required: "Email is required" } },
          { name: "mobile", type: "tel", label: "Mobile Number", validation: { required: "Mobile is required" } },
          { name: "password", type: "password", label: "Password ( Minimum 8 character )", validation: { required: "Password is required" } }
        ]}
        submitLabel="Create Account"
      />

    </>




  );
};

export default Step1;
