'use client'; import React from "react";
import style from "./finalStep.module.css";
import useRegistrationStore from "@/store/registrationStore";
import ProgressBar from "../ProgessBar/ProgressBar";

const FinalStep = ({ heading, subHeading, message, buttonLabel, onButtonClick }) => {
    const registrationType = useRegistrationStore(state => state.registrationType);
    const formData = useRegistrationStore(state => state.getFormData(registrationType));

    // Get proper name based on type
    let displayName = "";
    if (registrationType === "individual") {
        displayName = formData.name;
    } else if (registrationType === "business") {
        displayName = formData.businessName;
    } else if (registrationType === "towPartner") {
        displayName = formData.businessName;
    }

    return (
        <div className={style.container}>
            {heading && <h1 className={style.mainHeading}>{heading}</h1>}
            <ProgressBar />

            <div className={style.greetings}>
                {subHeading && <h2 className={style.subHeading}>{subHeading}</h2>}

                {displayName && (
                    <h2 >
                        {displayName}
                    </h2>
                )}

            </div>
            {message && (
                <p style={{ textAlign: "center", marginTop: "1rem" }}>{message}</p>
            )}

            {buttonLabel && (
                <button
                    className={style.submitBtn}
                    style={{ marginTop: "2rem" }}
                    onClick={onButtonClick}
                >
                    {buttonLabel}
                </button>
            )}
        </div>
    );
};

export default FinalStep;
