// src/app/Registration/components/Step3/Step3.jsx
import React from "react";
import StepUploadDocuments from "@/app/(site)/Registration/components/StepUploadDocuments/StepUploadDocuments";

const Step3 = () => {
  return (
    <StepUploadDocuments
      type="individual"
      heading="ACCOUNT SETUP"
      subHeading="Let’s personalize things a bit more."
      fields={[
        {
          name: "PreferredLocation",
          label: "Preferred Location",
          type: "text",
          validation: { required: "Preferred Location is required" }
        },
        {
          name: "VehicleMake",
          label: "Vehicle Make",
          type: "text",
          validation: { required: "Vehicle Make is required" }
        },
        {
          name: "ProfilePicture",
          label: "Add Profile Picture",
          type: "file"
        },
        {
          name: "acceptTerms",
          label:
            "I Confirm that I have read and accept the terms and conditions",
          type: "checkbox",
          validation: { required: "You must accept the terms" }
        }
      ]}
      submitLabel="Continue"
    />
  );
};

export default Step3;
