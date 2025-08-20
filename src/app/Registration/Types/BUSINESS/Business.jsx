'use client';
import useRegistrationStore from "@/store/registrationStore";
import ProgressBar from "../../components/ProgessBar/ProgressBar";

// Import all steps
import Step1 from "./Steps/Step1/Step1";
import Step2 from "./Steps/Step2/Step2";
import Step3 from "./Steps/Step3/Step3";
import Step4 from "./Steps/Step4/Step4";
import Step5 from "./Steps/Step5/Step5";

export default function Business() {
  const { currentStep, registrationType, nextStep, prevStep } = useRegistrationStore();

  // Safety: redirect or block if wrong type
  if (registrationType !== "business") {
    return <p>Please start registration from the main page.</p>;
  }

  const stepComponents = [<Step1 />, <Step2 />, <Step3 />, <Step4 />, <Step5 />];

  return (
    <div>
      {/* <ProgressBar /> */}
      {stepComponents[currentStep - 1]}

      {/* <div style={{ marginTop: "20px" }}>
        {currentStep > 1 && <button onClick={prevStep}>Back</button>}
        {currentStep < stepComponents.length && <button onClick={nextStep}>Next</button>}
        {currentStep === stepComponents.length && (
          <button onClick={() => alert("Submitting...")}>Submit</button>
        )}
      </div> */}
    </div>
  );
}
