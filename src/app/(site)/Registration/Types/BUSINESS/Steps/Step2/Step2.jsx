import React from 'react'
import StepTwo from '@/app/(site)/Registration/components/StepTwo/StepTwo'
const Step2 = () => {
  return (
    <div>
      <StepTwo
        heading="Choose Your Services"
        subHeading="What services do you offer"
        options={[
          { value: "VehicleDealership", label: "Vehicle Dealership" },
          { value: "GarageServices", label: "Garage Services" },
          { value: "SparePartsDealership", label: "Spare - Parts Dealership" },
          { value: "Cars/BikesOnRent", label: "Cars/Bikes on Rent" },
          { value: "Tow", label: "Tow" }
        ]}
        submitLabel="Continue"
      />

    </div>
  )
}

export default Step2
