import React from "react";
import useRegistrationStore from "../../../../store/registrationStore";
import style from "./progressBar.module.css";

const ProgressBar = () => {
  const { registrationType, currentStep, stepsConfig } = useRegistrationStore();

  if (!registrationType) return null;

  const steps = stepsConfig[registrationType] || [];
  const progress = Math.round((currentStep / steps.length) * 100);

  return (
    <div>
      {/* Desktop View - Steps */}
      <div className={style.desktopProgress}>
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div className={style.stepWrapper} key={index}>
              <div
                className={`${style.circle} ${
                  isActive ? style.active : isCompleted ? style.completed : ""
                }`}
              >
                {stepNumber}
              </div>

              <span
                className={`${style.label} ${
                  isActive ? style.activeLabel : ""
                }`}
              >
                {label}
              </span>

              {index < steps.length - 1 && (
                <div
                  className={`${style.line} ${
                    isCompleted ? style.completedLine : ""
                  }`}
                ></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile View - Percentage Bar */}
      <div className={style.mobileProgress}>
        <div className={style.progressBar}>
          <div
            className={style.progressFill}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <span className={style.percentage}>{progress}%</span>
      </div>
    </div>
  );
};

export default ProgressBar;
