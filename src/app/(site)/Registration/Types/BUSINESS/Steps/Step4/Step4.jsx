// src/app/Registration/components/Step2/Step2.jsx
import React from "react";
import StepUploadDocuments from "@/app/(site)/Registration/components/StepUploadDocuments/StepUploadDocuments";

const Step4 = () => {
  return (
    <StepUploadDocuments
      type="business"
      heading="BUSINESS REGISTRATION"
      subHeading="Add Business Info"
      fields={[
        {
          name: "BusinessAddress",
          label: "Business Address",
          type: "text",
          validation: { required: "Trade License is required" }
        },
        {
          name: "OperatingHours",
          label: "Operating Hours",
          type: "text"
        },
        {
          name: "ContactNumber",
          label: "Contact Number",
          type: "text"
        },
        {
          name: "GaragePhotos  ",
          label: "Garage Photos  ",
          type: "file",
          multiple: true,
          validation: { required: "You must accept the terms" }
        },
        {
          name: "TypesOfVehicleYouRepairSell  ",
          label: "Types of Vehicle You Repair/Sell  ",
          type: "text",
          validation: { required: "You must accept the terms" }
        }
      ]}
      submitLabel="Continue"
    />
  );
};

export default Step4;
