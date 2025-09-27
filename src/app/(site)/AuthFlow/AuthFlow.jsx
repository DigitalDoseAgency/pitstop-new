'use client'
import React, { useState } from 'react';
import Login from './FlowPages/Login/Login'; 
import Verification from './FlowPages/Verification/Verification';
import Success from './FlowPages/Successful/Successful';

const AuthFlow = ({ onClose }) => {
  const [step, setStep] = useState('login'); // 'login' | 'verify' | 'success'

  const handleNextStep = (next) => setStep(next);

  return (
    <>
      {step === 'login' && <Login onClose={onClose} onNext={() => handleNextStep('verify')} />}
      {step === 'verify' && <Verification onClose={onClose} onBack={() => handleNextStep('login')} onNext={() => handleNextStep('success')} />}
      {step === 'success' && <Success onClose={onClose} />}
    </>
  );
};


export default AuthFlow;
