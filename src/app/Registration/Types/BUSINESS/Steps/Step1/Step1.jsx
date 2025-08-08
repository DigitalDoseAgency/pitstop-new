import React from "react";
import StepOne from "../../../../components/StepOne/StepOne";

const Step1 = () => {
  return (
    <>
      <StepOne
        heading="Register Your Business"
        extraFields={[
          { name: "contactPerson", placeholder: "Contact Person Name" }
        ]}
        submitLabel="Register My Business"
        onSubmit={(data) => console.log("Business Step 1 Data:", data)}
      />


    </>




  );
};

export default Step1;
