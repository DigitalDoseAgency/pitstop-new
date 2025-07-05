"use client"
import { Button, Modal } from "react-bootstrap"
import { X } from 'lucide-react'
import logo from './assets/logo.png'
import OtpLogo from './assets/otp.webp'
import { useState, useRef, useEffect } from 'react'
import "./Signup.css"

const OtpModal = ({ 
  show, 
  handleClose, 
  phoneNumber, 
  email,
  onVerify, 
  onResendOtp, 
  onChangeNumber,
  verificationMethod = 'phone' // 'phone' or 'email'
}) => {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef([])

  useEffect(() => {
    if (show) inputRefs.current[0]?.focus()
  }, [show])

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    
    if (value && index < 5) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handleSubmit = () => {
    if (otp.join('').length === 6) {
      onVerify(otp.join(''))
    }
  }

  // Dynamic text based on verification method
  const verificationText = verificationMethod === 'phone' 
    ? `We have sent you a one-time password via SMS for Mobile Number Verification`
    : `We have sent you a one-time password via mail for Email Verification`

  // Display either phone number or email based on verification method
  const contactInfo = verificationMethod === 'phone' ? phoneNumber : email

  return (
    <Modal show={show} onHide={handleClose} centered className="border-0" dialogClassName="custom-modal-width">
      <Modal.Body className="px-5 py-0 position-relative">
        <div className="position-absolute" style={{ top: 10, right: 10 }}>
          <X 
            size={24} 
            onClick={handleClose} 
            style={{ cursor: 'pointer', color: '#6c757d' }}
          />
        </div>

        <div className="text-center py-4">
          <img src={logo} alt="" height={54} className="mb-2" /> <br />
          <img src={OtpLogo} alt="" height={200} />
          <h3 className="fs-5 fw-bold">OTP Verification</h3>
          <p className="text-muted small">
            {verificationText}
          </p>
          {contactInfo && (
            <p className=" text-muted small">
              {verificationMethod === 'phone' ? 'Mobile:' : 'Email:'} {contactInfo}
            </p>
          )}
        </div>

        <div className="px-4">
          <div className="d-flex justify-content-center gap-3 mb-4">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={otp[index]}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="form-control text-center py-2 otp-input"
                style={{
                  width: '40px',
                  height: '45px',
                  fontSize: '18px',
                  borderColor: '#F4B520',
                  backgroundColor:'#DCDCDC4D'
                }}
              />
            ))}
          </div>

          <p className="text-center mb-4 small">
  Want to change your {verificationMethod === 'phone' ? 'contact number' : 'email ID'}?{' '}
  <span 
    className="text-warning" 
    style={{ cursor: 'pointer' }}
    onClick={onChangeNumber}
  >
    Change here
  </span>
</p>

          <div className="d-flex flex-column gap-3 mb-5">
            <Button 
              variant="warning" 
              className="text-white fw-medium py-2 fs-6"
              onClick={handleSubmit}
            >
              Verify & Proceed
            </Button>
            <span 
              className="text-center" 
              style={{ 
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
              onClick={onResendOtp}
            >
              Resend OTP
            </span>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default OtpModal