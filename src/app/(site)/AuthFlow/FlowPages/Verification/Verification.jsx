'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import OtpInput from 'react-otp-input';
import { MdOutlineArrowBack } from 'react-icons/md';
import { RxCrossCircled } from 'react-icons/rx';
import style from './verification.module.css';

const OtpVerification = ({ onBack, onClose, onVerify , onNext}) => {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleVerify = () => {
    if (otp.length === 4) {
      onNext(); // Call success handler
    }
  };

  return (
    <div className={style.overlay}>
      <div className={style.verificationPopUp}>
        {/* Left Section */}
        <section className={style.formImg}>
          <Image
            src="/AuthAssets/image 177.png"
            alt="OTP Visual"
            fill
            className={style.formMainImg}
          />
          <Image
            src="/AuthAssets/Pitstop Logo Variations - Black Logo For PNGs-04 1.png"
            width={201}
            height={77}
            className={style.verificationLogo}
            alt="Pitstop Logo"
          />
        </section>

        {/* Right Section */}
        <section className={style.form}>
          <div className={style.formContainer}>
            <div className={style.formHeading}>
              <button onClick={onBack} className={style.backButton}>
                <MdOutlineArrowBack className={style.backIcon} />
              </button>
              <h1>Verification code</h1>
              <RxCrossCircled className={style.closeIcon} onClick={onClose} />
            </div>

            <p className={style.infoText}>
              An OTP is sent to your number <br />
              <span className={style.phoneNumber}>8412958***</span>
            </p>

            <label className={style.otpLabel}>ENTER 4 DIGIT OTP</label>
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4}
              renderInput={(props) => <input {...props} className={style.otpInput} />}
              containerStyle={style.otpContainer}
            />

            <button className={style.verifyBtn} onClick={handleVerify}>
              Verify
            </button>

            <p className={style.resendText}>
              Haven’t received it yet?
              <span className={style.timerBox}>
                {timer > 0 ? `00:${timer < 10 ? '0' + timer : timer}` : '00:00'}
              </span>
            </p>

            <p className={style.spamNote}>
              In case you don’t find our email in your inbox, please check your spam folder
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OtpVerification;
