import { useState } from "react";
import { Navbar, Nav, Container, Button, Dropdown, Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import logo from "./assets/PitStopLog.webp";
import LoginModal from "../auth/Login.jsx";
import SignupModal from "../auth/Signup.jsx";

const TransparentNavbar = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const [hoverDropdown, setHoverDropdown] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleShowOffcanvas = () => setShowOffcanvas(true);

  const handleMouseEnter = (menu) => setHoverDropdown(menu);
  const handleMouseLeave = () => setHoverDropdown(null);

  const handleShowLoginModal = () => setShowLoginModal(true);
  const handleCloseLoginModal = () => setShowLoginModal(false);

  const handleShowSignupModal = () => setShowSignupModal(true);
  const handleCloseSignupModal = () => setShowSignupModal(false);

  return (
    <>
      {/* Main Navbar */}
      <Navbar expand="lg" className="navbar-blur header" fixed="top">
        <Container fluid>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="me-4 logo">
            <img src={logo} height={34} width={104} alt="PitStop Logo" />
          </Navbar.Brand>

          {/* Hamburger for Mobile */}
          <Button variant="outline-light" className="d-lg-none me-2 navbar-toggler" onClick={handleShowOffcanvas}>
            <span className="navbar-toggler-icon"></span>
          </Button>

          {/* Center Menu Links */}
          <Nav className="mx-auto d-none d-lg-flex align-items-center justify-content-between menu-spacing">
            <Nav.Link as={Link} to="/" className="mx-3">Home</Nav.Link>

            <Dropdown
              className="mx-3"
              show={hoverDropdown === "buySell"}
              onMouseEnter={() => handleMouseEnter("buySell")}
              onMouseLeave={handleMouseLeave}
            >
              <Dropdown.Toggle variant="link" className="nav-link dropdown-toggle p-0" bsPrefix="custom-dropdown-toggle">
                Buy/Sell
              </Dropdown.Toggle>
              <Dropdown.Menu className="dropdown-blur">
                <Dropdown.Item as={Link} to="/feature">Buy Vehicle</Dropdown.Item>
                <Dropdown.Item as={Link} to="/feature">Sell Vehicle</Dropdown.Item>
                <Dropdown.Item as={Link} to="/feature">Trade-In</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Nav.Link as={Link} to="/rental" className="mx-3">Rent</Nav.Link>
            <Nav.Link as={Link} to="/spare-part" className="mx-3">Spare Parts</Nav.Link>

            <Dropdown
              className="mx-3"
              show={hoverDropdown === "services"}
              onMouseEnter={() => handleMouseEnter("services")}
              onMouseLeave={handleMouseLeave}
            >
              <Dropdown.Toggle variant="link" className="nav-link dropdown-toggle p-0" bsPrefix="custom-dropdown-toggle">
                Services
              </Dropdown.Toggle>
              <Dropdown.Menu className="dropdown-blur">
                <Dropdown.Item as={Link} to="/service">Maintenance</Dropdown.Item>
                <Dropdown.Item as={Link} to="/service">Repair</Dropdown.Item>
                <Dropdown.Item as={Link} to="/service">Inspection</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>

          {/* Right Side Buttons */}
          <div className="d-none d-lg-flex">
            <Button variant="light" className="me-2 signup" onClick={handleShowSignupModal}>Sign Up</Button>
            <Button variant="outline-dark" className="login" onClick={handleShowLoginModal}>Login</Button>
          </div>
        </Container>
      </Navbar>

      {/* Mobile Offcanvas Menu */}
      <Offcanvas show={showOffcanvas} onHide={handleCloseOffcanvas} placement="start" className="offcanvas-blur">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <div className="logo">
              <img height={24} width={64} src={logo} alt="PitStop Logo" />
            </div>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link as={Link} to="/" className="navMenu mb-2">Home</Nav.Link>

            <Dropdown className="mb-2">
              <Dropdown.Toggle variant="link" className="nav-link dropdown-toggle p-0 navMenu">
                Buy/Sell
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/feature">Buy Vehicle</Dropdown.Item>
                <Dropdown.Item as={Link} to="/feature">Sell Vehicle</Dropdown.Item>
                <Dropdown.Item as={Link} to="/feature">Trade-In</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Nav.Link as={Link} to="/rental" className="mb-2 navMenu">Rent</Nav.Link>
            <Nav.Link as={Link} to="/spare-part" className="mb-2 navMenu">Spare Parts</Nav.Link>

            <Dropdown className="mb-2">
              <Dropdown.Toggle variant="link" className="nav-link dropdown-toggle p-0 navMenu">
                Services
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/service">Maintenance</Dropdown.Item>
                <Dropdown.Item as={Link} to="/service">Repair</Dropdown.Item>
                <Dropdown.Item as={Link} to="/service">Inspection</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <div className="mt-3">
              <Button variant="outline-dark" className="me-2 w-100 mb-2" onClick={handleShowLoginModal}>Login</Button>
              <Button variant="dark" className="w-100" onClick={handleShowSignupModal}>Signup</Button>
            </div>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Auth Modals */}
      <LoginModal 
        show={showLoginModal} 
        handleClose={handleCloseLoginModal} 
      />
      
      <SignupModal
        show={showSignupModal}
        handleClose={handleCloseSignupModal}
      />
    </>
  );
};

export default TransparentNavbar;
