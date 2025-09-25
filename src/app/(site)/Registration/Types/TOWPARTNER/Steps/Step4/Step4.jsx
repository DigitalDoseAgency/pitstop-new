import React from 'react'
import { useRouter } from "next/navigation";
import FinalStep from '@/app/(site)/Registration/components/FinalStep/FinalStep'

const Step4 = () => {
  const router = useRouter();
  return (
    <div>
      <FinalStep
        heading="APPROVAL & ACTIVATION"
        subHeading="You’re all set! Once approved, you’ll start receiving tow requests near you."
        buttonLabel="Go Live Now"
        onButtonClick={() => router.push("/")}
      />
    </div>
  )
}

export default Step4
