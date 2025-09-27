// src/app/Registration/components/Step2/Step2.jsx
import React from "react";
import StepUploadDocuments from "@/app/(site)/Registration/components/StepUploadDocuments/StepUploadDocuments";

const Step2 = () => {
  return (
    <StepUploadDocuments
      type="towPartner"
      heading="Upload Documents"
      subHeading="Please upload the following to get verified."
      fields={[
        {
          name: "TowTruckDetails",
          label: "Tow Truck Details (Plate Number, Make)",
          type: "file",
          validation: { required: "Tow Truck Details is required" }
        },
        {
          name: "licenseDocument",
          label: "Driver’s License or Company Trade License",
          type: "file",
          validation: { required: "License is required" }
        },
        {
          name: "insuranceDocument",
          label: "Insurance Document (optional)",
          type: "file"
        },
        {
          name: "acceptTerms",
          label: "I Confirm that I have read and accept the terms and conditions",
          type: "checkbox",
          validation: { required: "You must accept the terms" }
        }
      ]}
      submitLabel="Continue"
    />
  );
};

export default Step2;
