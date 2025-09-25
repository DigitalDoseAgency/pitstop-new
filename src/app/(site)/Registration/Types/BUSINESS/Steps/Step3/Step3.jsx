// src/app/Registration/components/Step2/Step2.jsx
import React from "react";
import StepUploadDocuments from "@/app/(site)/Registration/components/StepUploadDocuments/StepUploadDocuments";

const Step3 = () => {
  return (
    <StepUploadDocuments
      type="business"
      heading="BUSINESS REGISTRATION"
      subHeading="Almost done. Let’s verify your business."
      fields={[
        {
          name: "TradeLicense",
          label: "Trade License",
          type: "text",
          validation: { required: "Trade License is required" }
        },
        {
          name: "CompanyLogo",
          label: "Company Logo (optional)",
          type: "file"
        },
        {
          name: "VATGSTNumber",
          label: "VAT / GST Number (optional)",
          type: "text"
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
