import React from 'react'
import { useRouter } from "next/navigation";
import FinalStep from '@/app/(site)/Registration/components/FinalStep/FinalStep'

const Step4 = () => {
  const router = useRouter();
  return (
    <div>
      <FinalStep
        heading="WELCOME SCREEN"
        subHeading="Welcome to Pitstop,"
        message="You’re all set. Explore the dashboard, post listings, or book services right away."
        buttonLabel="Take me to Dashboard"
        onButtonClick={() => router.push("/")}
      />
    </div>
  )
}

export default Step4
