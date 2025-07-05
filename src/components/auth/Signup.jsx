"use client"
import { Button, Modal, Form, InputGroup } from "react-bootstrap"
import { ChevronDown, X } from 'lucide-react'
import logo from './assets/logo.png'
import { useState } from 'react'
import OtpModal from './otpModal.jsx'
import "./Signup.css"

const SignupModal = ({ show, handleClose, onLoginClick }) => {
  const [showOtpModal, setShowOtpModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    profile: ''
  })
  const [isLoading, setIsLoading] = useState(false) // Added loading state

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true) // Start loading
    
    // Simulate API call
    setTimeout(() => {
      setShowOtpModal(true)
      setIsLoading(false) // Stop loading when OTP modal appears
    }, 1000)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleVerifyOtp = (otp) => {
    console.log('Verifying OTP:', otp)
    // Handle verification logic
  }

  const handleResendOtp = () => {
    console.log('Resending OTP to:', formData.phone)
    // Handle resend logic
  }

  const handleChangeNumber = () => {
    setShowOtpModal(false)
  }

  return (
    <>
      {/* Signup Modal - Only shows when show is true AND OTP modal isn't showing */}
      <Modal 
        show={show && !showOtpModal} 
        onHide={handleClose} 
        centered 
        className="border-0" 
        dialogClassName="custom-modal-width"
      >
        <Modal.Body className="px-5 py-0 position-relative">
          {/* Close button */}
          <div className="position-absolute" style={{ top: 10, right: 10 }}>
            <X 
              size={24} 
              onClick={handleClose} 
              style={{ cursor: 'pointer', color: '#6c757d' }}
            />
          </div>

          {/* Logo and title */}
          <div className="text-center signuoLoo py-4">
            <img src={logo} alt="" height={54} className="mb-4" />
            <h3 className="fs-5 fw-bold">Sign up</h3>
          </div>

          {/* Form section */}
          <div className="px-4">
            <p className="fw-medium mb-3">Enter Your Details</p>

            <Form onSubmit={handleSubmit}>
              {/* Name field */}
              <Form.Group className="mb-3">
                <Form.Control 
                  type="text" 
                  placeholder="Name" 
                  className="border-warning py-2"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              {/* Phone field */}
              <Form.Group className="mb-3">
                <div className="d-flex border rounded border-warning">
                  <div className="py-1 px-2 text-muted d-flex align-items-center">
                    +971
                  </div>
                  <div 
                    className="bg-secondary" 
                    style={{ 
                      width: '1px', 
                      marginTop: '8px',
                      marginBottom: '8px',
                      backgroundColor: 'currentColor'
                    }}
                  ></div>
                  <input 
                    type="tel" 
                    placeholder="5XX XXX XXX" 
                    className="form-control border-0 py-2"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <Form.Text className="text-muted small ps-1">Preferably your WhatsApp number</Form.Text>
              </Form.Group>

              {/* Email field */}
              <Form.Group className="mb-3">
                <Form.Control 
                  type="email" 
                  placeholder="Email ID" 
                  className="border-warning py-2"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              {/* Profile selection */}
              <Form.Group className="mb-4">
                <InputGroup className="border-warning rounded">
                  <Form.Control 
                    placeholder="Choose Profile" 
                    className="border-warning py-2" 
                    readOnly
                    name="profile"
                    value={formData.profile}
                    onChange={handleInputChange}
                    required
                  />
                  <InputGroup.Text className="bg-white border-warning">
                    <div><ChevronDown /></div> 
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              {/* Action buttons - Updated with loading state */}
              <div className="d-flex gap-2 mb-5">
                <Button 
                  variant="warning" 
                  className="flex-grow-1 text-white fw-medium py-2 fs-6"
                  type="submit"
                  disabled={isLoading} // Disable during loading
                >
                  {isLoading ? 'Sending OTP...' : 'Next'} {/* Change text based on state */}
                </Button>
                <Button 
                  variant="outline-warning" 
                  className="flex-grow-1 py-2 fs-6 cancel-btn" 
                  onClick={handleClose}
                  style={{
                    color: '#F4B520',
                    borderColor: '#F4B520',
                    backgroundColor: 'transparent'
                  }}
                  disabled={isLoading} // Disable during loading
                >
                  Cancel
                </Button>
              </div>
            </Form>
          </div>

          {/* OR separator */}
          <div className="mb-2">
            <div className="d-flex align-items-center">
              <hr className="flex-grow-1" />
              <span className="px-3 fw-bold text-secondary">OR</span>
              <hr className="flex-grow-1" />
            </div>
          </div>
        </Modal.Body>
        
        {/* Login footer */}
        <div className="px-0 mx-0 mb-4"> 
          <div className="py-2 w-100 text-center" style={{ backgroundColor: '#979797' }}>
            <p className="mb-0 text-white">
              Already have an account?{' '}
              <span 
                className="fw-semibold" 
                style={{ cursor: 'pointer' }}
                onClick={onLoginClick}
              >
                Log In
              </span>
            </p>
          </div>
        </div> 
      </Modal>

      {/* OTP Modal */}
      <OtpModal 
        show={showOtpModal}
        handleClose={() => {
          setShowOtpModal(false)
          handleClose() // Close both modals
        }}
        phoneNumber={formData.phone}
        onVerify={handleVerifyOtp}
        onResendOtp={handleResendOtp}
        onChangeNumber={handleChangeNumber}
      />
    </>
  )
}

export default SignupModal