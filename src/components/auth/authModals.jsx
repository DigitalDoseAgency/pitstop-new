"use client"
import { useState } from 'react'
import SignupModal from './Signup.jsx'  // Make sure file name matches exactly
import LoginModal from './Login.jsxjsx'    // Make sure file name matches exactly

export default function AuthModal() {
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)

  // Handle closing both modals (for safety)
  const closeAllModals = () => {
    setShowSignupModal(false)
    setShowLoginModal(false)
  }

  // Function to switch from signup to login
  const handleLoginClick = () => {
    closeAllModals()
    // Small delay to ensure first modal closes before opening the second
    setTimeout(() => {
      setShowLoginModal(true)
    }, 100)
  }

  // Function to switch from login to signup
  const handleSignupClick = () => {
    closeAllModals()
    // Small delay to ensure first modal closes before opening the second
    setTimeout(() => {
      setShowSignupModal(true)
    }, 100)
  }

  return (
    <div className="auth-container">
      <div className="d-flex gap-2 justify-content-center">
        <button 
          onClick={() => setShowSignupModal(true)}
          className="btn btn-primary"
        >
          Open Signup Modal
        </button>
        <button 
          onClick={() => setShowLoginModal(true)} 
          className="btn btn-secondary"
        >
          Open Login Modal
        </button>
      </div>
      
      {/* Signup Modal */}
      <SignupModal 
        show={showSignupModal}
        handleClose={() => setShowSignupModal(false)}
        onLoginClick={handleLoginClick}
      />
      
      {/* Login Modal */}
      <LoginModal 
        show={showLoginModal}
        handleClose={() => setShowLoginModal(false)}
        onSignupClick={handleSignupClick}
      />
    </div>
  )
}