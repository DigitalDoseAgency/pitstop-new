"use client";
import { Button, Modal, Form } from "react-bootstrap";
import { useState } from "react";
import logo from "./assets/logo.png";
import "./Login.css";
import { X } from "lucide-react";
import OtpModal from "./otpModal.jsx";

const LoginModal = ({ show, handleClose, onSignupClick }) => {
  const [loginMethod, setLoginMethod] = useState("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState(""); // Added name state for phone login
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState("phone");
  const [isLoading, setIsLoading] = useState(false);

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phoneNumber.trim()) return; // Validate fields
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVerificationMethod("phone");
      setShowOtpModal(true);
      setIsLoading(false);
    }, 1000);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return; // Validate email
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVerificationMethod("email");
      setShowOtpModal(true);
      setIsLoading(false);
    }, 1000);
  };

  const handleOtpVerification = (otp) => {
    console.log("Verifying OTP:", otp);
    // Add your OTP verification logic here
  };

  const handleResendOtp = () => {
    console.log("Resending OTP via", verificationMethod);
    // Add your resend OTP logic here
  };

  const handleChangeContact = () => {
    setShowOtpModal(false);
  };

  return (
    <>
      {/* Login Modal - only shown when OTP modal is not visible */}
      {!showOtpModal && (
        <Modal
          show={show}
          onHide={handleClose}
          centered
          className="login-modal"
          dialogClassName="custom-modal-width"
        >
          <Modal.Body className="border-0 pb-0 justify-content-center pt-4 px-5 position-relative">
            <div className="position-absolute" style={{ top: 10, right: 10 }}>
              <X
                size={24}
                onClick={handleClose}
                style={{ cursor: "pointer", color: "#6c757d" }}
              />
            </div>

            <div className="logocontainer pt-4">
              <div className="text-center w-100 mb-4">
                <img src={logo} alt="" height={54} className="loginLogoLoo" />
              </div>
              <h4 className="text-center mb-3">Log In</h4>
            </div>

            <div className="px-4">
              <p className="fw-medium mb-2">Enter Your Details</p>

              {loginMethod === "phone" ? (
                <Form onSubmit={handlePhoneSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="text"
                      placeholder="Name"
                      className="border-warning py-2"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-2">
                    <div className="d-flex border rounded border-warning">
                      <div className="py-1 px-2 text-muted d-flex align-items-center">
                        +971
                      </div>
                      <div
                        className="bg-secondary"
                        style={{
                          width: "1px",
                          marginTop: "8px",
                          marginBottom: "8px",
                          backgroundColor: "currentColor",
                        }}
                      ></div>
                      <Form.Control
                        type="tel"
                        placeholder="5XX XXX XXX"
                        className="border-0 py-2"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                      />
                    </div>
                    <Form.Text className="text-muted small ps-1">
                     ( Preferably your WhatsApp number)
                    </Form.Text>
                  </Form.Group>

                  <div className="d-flex gap-2 mt-4 mb-3">
                    <Button
                      variant="warning"
                      className="flex-grow-1 text-white fw-medium py-2 fs-6"
                      type="submit"
                      disabled={isLoading}
                    >
                      {isLoading ? "Sending OTP..." : "Submit"}
                    </Button>
                    <Button
                      variant="outline-warning"
                      className="flex-grow-1 py-2 fs-6 cancel-btn"
                      onClick={handleClose}
                      style={{
                        color: "#F4B520",
                        borderColor: "#F4B520",
                        backgroundColor: "transparent",
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              ) : (
                <Form onSubmit={handleEmailSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      placeholder="Email ID"
                      className="border-warning py-2"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <div className="d-flex gap-2 mt-4 mb-3">
                    <Button
                      variant="warning"
                      className="flex-grow-1 text-white fw-medium py-2 fs-6"
                      type="submit"
                      disabled={isLoading}
                    >
                      {isLoading ? "Sending OTP..." : "Submit"}
                    </Button>
                    <Button
                      variant="outline-warning"
                      className="flex-grow-1 py-2 fs-6 cancel-btn"
                      onClick={handleClose}
                      style={{
                        color: "#F4B520",
                        borderColor: "#F4B520",
                        backgroundColor: "transparent",
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              )}
            </div>

            <div className="text-center my-3 position-relative">
              <hr />
              <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted">
                OR
              </span>
            </div>

            <div className="text-center mb-3">
              <Button
                variant="link"
                className="text-decoration-none p-0"
                onClick={() =>
                  setLoginMethod(loginMethod === "phone" ? "email" : "phone")
                }
                style={{ color: "#000000" }}
              >
                Continue with{" "}
                <span style={{ color: "#F4B520" }}>
                  {loginMethod === "phone" ? "Email ID" : "Phone"}
                </span>
              </Button>
            </div>
          </Modal.Body>

          <div className="px-0 mx-0 mb-5">
            <div
              className="py-2 w-100 text-center"
              style={{ backgroundColor: "#979797" }}
            >
              <p className="mb-0 text-white">
                Don't have an account?{" "}
                <span
                  className="fw-semibold"
                  style={{ cursor: "pointer" }}
                  onClick={onSignupClick}
                >
                  Sign Up
                </span>
              </p>
            </div>
          </div>
        </Modal>
      )}

      {/* OTP Modal - shown independently */}
      <OtpModal
        show={showOtpModal}
        handleClose={() => {
          setShowOtpModal(false);
          handleClose(); // Also close the login modal if needed
        }}
        phoneNumber={phoneNumber}
        email={email}
        onVerify={handleOtpVerification}
        onResendOtp={handleResendOtp}
        onChangeNumber={handleChangeContact}
        verificationMethod={verificationMethod}
      />
    </>
  );
};

export default LoginModal;