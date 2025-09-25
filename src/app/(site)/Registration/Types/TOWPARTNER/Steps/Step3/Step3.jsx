// src/app/Registration/components/Step3/Step3.jsx
import React from "react";
import StepUploadDocuments from "@/app/(site)/Registration/components/StepUploadDocuments/StepUploadDocuments";

const Step3 = () => {
  return (
    <StepUploadDocuments
      type="towPartner"
      heading="Upload Documents"
      subHeading="Please upload the following to get verified."
      fields={[
        {
          name: "AutoLocation",
          label: "Auto-location detection",
          type: "text",
          validation: { required: "Auto-location detection is required" }
        },
        {
          name: "PickUp",
          label: "Set Pick-Up Emirates",
          type: "select",
          options: [
            { label: "Abu Dhabi", value: "abu_dhabi" },
            { label: "Dubai", value: "dubai" },
            { label: "Sharjah", value: "sharjah" },
            { label: "Ajman", value: "ajman" },
            { label: "Umm Al Quwain", value: "umm_al_quwain" },
            { label: "Ras Al Khaimah", value: "ras_al_khaimah" },
            { label: "Fujairah", value: "fujairah" }
          ],
          validation: { required: "Set Pick-Up Emirates is required" }
        },
        {
          name: "RadiusSelectedEmirates",
          label: "Set Radius Within Selected Emirates",
          type: "select",
          options: [
            { label: "5 km", value: "5" },
            { label: "10 km", value: "10" },
            { label: "15 km", value: "15" },
            { label: "20 km", value: "20" },
            { label: "25 km", value: "25" },
            { label: "30 km", value: "30" },
            { label: "40 km", value: "40" },
            { label: "50 km", value: "50" }
          ]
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

export default Step3;
