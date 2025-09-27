import React from 'react'
import { useRouter } from "next/navigation";
import FinalStep from '@/app/(site)/Registration/components/FinalStep/FinalStep'

const Step5 = () => {
  const router = useRouter();
  return (
    <div>
      <FinalStep
        heading="WELCOME SCREEN"
        subHeading="Thank you for registering!,"
        buttonLabel="Explore your Dashboard"
        onButtonClick={() => router.push("/")}
      />
    </div>
  )
}

export default Step5
