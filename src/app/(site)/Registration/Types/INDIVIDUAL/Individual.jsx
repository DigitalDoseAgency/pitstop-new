'use client';
import useRegistrationStore from "../../../../../store/registrationStore";
import ProgressBar from "../../components/ProgessBar/ProgressBar";


// Import all steps
import Step1 from "./Steps/Step1/Step1";
import Step2 from "./Steps/Step2/Step2";
import Step3 from "./Steps/Step3/Step3";
import Step4 from "./Steps/Step4/Step4";

import style from './individual.module.css'

export default function Individual() {
  const { currentStep, registrationType, nextStep, prevStep } = useRegistrationStore();

  // If the user somehow lands here without choosing "individual"
  if (registrationType !== "individual") {
    return <p>Please start your registration from the main page.</p>;
  }

  const stepComponents = [<Step1 />, <Step2 />, <Step3 />, <Step4 />];

  return (
    <div className={style.individualSection}>
      {/* Progress Bar */}
     

      {/* Render the current step */}
      {stepComponents[currentStep - 1]}

    
    </div>
  );
}
