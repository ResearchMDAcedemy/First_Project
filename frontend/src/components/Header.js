import React from "react";
import logo from "../assets/ResearchMD Logo.png";

// Define the styles for the desktop header layout
const headerStyle = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 30px",
  backgroundColor: "#0056b3",
  color: "white",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  height: "60px",
  position: "fixed",
  width: "95%",
  top: 0,
  zIndex: 1000,
};

const logoContainerStyle = {
  display: "flex",
  alignItems: "center",
  fontSize: "24px",
  fontWeight: "bold",
  cursor: "pointer",
};

const logoWrapperStyle = {
  backgroundColor: "transperent",
  padding: "5px",
  borderRadius: "4px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: "10px",
};

const logoImageStyle = {
  height: "140px",
  width: "auto",
};

const navStyle = {
  display: "flex",
  gap: "25px",
};

const linkStyle = (isActive, isSpecial = false) => ({
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
  padding: "5px 10px",
  borderRadius: "4px",
  cursor: "pointer",
  transition: "background-color 0.3s",
  backgroundColor: isSpecial
    ? "#f0ad4e"
    : isActive
    ? "transparent"
    : "transparent",
});

// Accept navigate, currentPage, isAuthenticated, and onLogout as props
const Header = ({ navigate, currentPage, isAuthenticated, onLogout }) => {
  return (
    <header style={headerStyle}>
      {/* Left Corner: Logo and Website Name (Clickable to Home) */}
      <div style={logoContainerStyle} onClick={() => navigate("home")}>
        <div style={logoWrapperStyle}>
          {/* Ensure your logo is located at frontend/src/images/logo.png */}
          <img src={logo} alt="ResearchMD Logo" style={logoImageStyle} />
        </div>
        <span style={{ color: "#f5f6f8ff", fontWeight: "bold" }}>ResearchMD</span>
        <span style={{ color: "#f3b044ff", fontWeight: "bold" }}>Acedemy</span>
      </div>

      {/* Right Corner: Navigation Tabs */}
      <nav style={navStyle}>
        {/* Main Navigation Links */}
        <a
          href="/#home"
          onClick={() => navigate("home")}
          style={linkStyle(currentPage === "home")}
        >
          Home
        </a>
        <a
          href="/#courses"
          onClick={(e) => {
            e.preventDefault();
            navigate("/#courses");
          }}
          style={linkStyle(currentPage === "courses")}
        >
          Courses
        </a>

        <a
          href="/#faq"
          onClick={() => navigate("/#faq")}
          style={linkStyle(currentPage === "faq")}
        >
          FAQ
        </a>

        {/* Authentication Links (Conditional Rendering) */}
        {!isAuthenticated ? (
          <>
            <a
              href="#!"
              onClick={() => navigate("login")}
              style={linkStyle(currentPage === "login")}
            >
              Login
            </a>
            <a
              href="#!"
              onClick={() => navigate("register")}
              style={linkStyle(currentPage === "register", true)}
            >
              Register
            </a>
          </>
        ) : (
          <a href="#!" onClick={onLogout} style={linkStyle(false, true)}>
            Logout
          </a>
        )}
      </nav>
    </header>
  );
};

export default Header;
