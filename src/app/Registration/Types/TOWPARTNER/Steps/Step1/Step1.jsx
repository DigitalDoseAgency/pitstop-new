import React from "react";
import StepOne from "../../../../components/StepOne/StepOne";

const Step1 = () => {
  return (
    <>
      <StepOne
        heading="PARTNER REGISTRATION"
        subHeading="Become a verified Pitstop Tow Partner..."
        fields={[
          { name: "BusinessName", label: "Business Name", validation: { required: "Business Name is required" } },
          {
            name: "vehicleTypes", label: "Vehicle Types", type: "select", multiple: true, options: [
              { value: "car", label: "Car" },
              { value: "truck", label: "Truck" },
              { value: "bike", label: "Bike" }
            ], validation: { required: "Please select at least one vehicle type" }
          },
          { name: "mobile", type: "tel", label: "Mobile Number", validation: { required: "Mobile is required" } },
          { name: "email", type: "email", label: "Email", validation: { required: "Email is required" } }
        ]}
        submitLabel="Create Account"
      />


    </>




  );
};

export default Step1;
