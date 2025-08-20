import React from 'react'
import StepOne from "../../../../components/StepOne/StepOne";


const Step1 = () => {
  return (
    <div>
      <StepOne
        heading="ACCOUNT SETUP"
        subHeading="Let’s create your Pitstop account."
        fields={[
          { name: "name", label: "Name", validation: { required: "Name is required" } },
          { name: "email", type: "email", label: "Email Address", validation: { required: "Email is required" } },
          { name: "mobile", type: "tel", label: "Mobile Number", validation: { required: "Mobile is required" } },
          { name: "password", type: "password", label: "Password ( Minimum 8 character )", validation: { required: "Password is required" } }
        ]}
        submitLabel="Create Account"
      />




    </div>
  )
}

export default Step1
