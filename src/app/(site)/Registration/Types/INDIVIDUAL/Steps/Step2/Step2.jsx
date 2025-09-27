import React from 'react'
import StepTwo from '@/app/(site)/Registration/components/StepTwo/StepTwo'
const Step2 = () => {
  return (
    <div>
      <StepTwo
        heading="Choose Your Services"
        subHeading="What do you want to do"
        options={[
          { value: "BuyCarBikeSparePart", label: "Buy Car / Bike / Spare Parts" },
          { value: "renting", label: "Rent Car / Bike" },
          { value: "Recover/TowServices", label: "Recover/Tow services" },
          { value: "SellMyVehicleSpareParts", label: "Sell My Vehicle or Spare Parts" },
          { value: "Find Garages", label: "Find Garages" }
        ]}
        submitLabel="Continue"
      />

    </div>
  )
}

export default Step2
