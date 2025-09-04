"use client";
import React from "react";
import useEvaluateVehicleStore from "@/store/evaluateVehicleStore";

// Steps
import Step1 from "./Steps/Step1/Step1";         
import SubStep1 from "./Steps/Step1/SubStep1";   
import Step2 from "./Steps/Step2/Step2";         
import Step3 from "./Steps/Step3/Step3";         
import Step4 from "./Steps/Step4/Step4";         
import Step5 from "./Steps/Step5/Step5";         
import SubStep5 from "./Steps/Step5/SubStep5";   
import Step6 from "./Steps/Step6/Step6";         
import Step7 from "./Steps/Step7/Step7";         
import Step8 from "./Steps/Step8/Step8";         

import Navbar from "./Steps/Navbar/Navbar";
import style from "./entryPoint.module.css";

const EntryPoint = () => {
  const { steps, currentStepId, currentSubStepIndex } = useEvaluateVehicleStore();

  const renderStep = () => {
    switch (currentStepId) {
      case "brand":
        return currentSubStepIndex === 0 ? <Step1 /> : <SubStep1 />;
      case "year":
        return <Step2 />;
      case "model":
        return <Step3 />;
      case "variant":
        return <Step4 />;
      case "regState":
        return currentSubStepIndex === 0 ? <Step5 /> : <SubStep5 />;
      case "kmsDriven":
        return <Step6 />;
      case "location":
        return <Step7 />;
      case "estimate":
        return <Step8 />;
      default:
        return <Step1 />;
    }
  };

  const activeStep = steps.find((s) => s.id === currentStepId);

  return (
    <div className={style.EntryPoint}>
      <div className={style.StepContent}>
        {activeStep?.showNavbar && (
          <div className={style.NavbarWrapper}>
            <Navbar />
          </div>
        )}
        <div className={style.InnerContent}>{renderStep()}</div>
      </div>
    </div>
  );
};

export default EntryPoint;
