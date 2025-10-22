import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import TermsPDF from "./Resume.pdf";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password2: "",
    phone: "",
    agreedToTerms: false,
  });

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const { name, email, password, password2, phone, agreedToTerms } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onCheckboxChange = (e) =>
    setFormData({ ...formData, agreedToTerms: e.target.checked });

  const onTermsClick = (e) => {
    e.preventDefault();
    window.open(TermsPDF, "_blank");
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (password !== password2) {
      setIsError(true);
      setMessage("Passwords do not match.");
      return;
    }

    if (!agreedToTerms) {
      setIsError(true);
      setMessage("You must agree to the terms and conditions.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/users/register", {
        name,
        email,
        password,
        phone,
      });

      setIsError(false);
      setMessage("Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setIsError(true);
      setMessage(
        err.response?.data?.message || "Registration failed. Please try again."
      );
      console.error("Frontend Registration Error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="register-container">
      <div className="form-card">
        <h2 className="form-header">Create Your Researcher Account</h2>

        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label htmlFor="name" className="label-style">
              Name:
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={onChange}
                className="input-style"
                placeholder="Full Name"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="email" className="label-style">
              Email ID:
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={onChange}
                className="input-style"
                placeholder="example@research.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="password" className="label-style">
              Password:
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={onChange}
                className="input-style"
                placeholder="Secure Password (Min 6 chars)"
                minLength="6"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="password2" className="label-style">
              Confirm Pass:
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password2"
                name="password2"
                value={password2}
                onChange={onChange}
                className="input-style"
                placeholder="Re-enter Password"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="phone" className="label-style">
              Phone Number:
            </label>
            <div className="input-wrapper">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={phone}
                onChange={onChange}
                className="input-style"
                placeholder="Phone number"
                required
              />
            </div>
          </div>

          <div className="checkbox-row">
            <input
              type="checkbox"
              id="agreedToTerms"
              name="agreedToTerms"
              checked={agreedToTerms}
              onChange={onCheckboxChange}
              style={{ marginRight: "10px", transform: "scale(1.2)" }}
            />
            <label htmlFor="agreedToTerms" style={{ fontWeight: "normal" }}>
              I agree to all
              <a href="#!" onClick={onTermsClick} className="terms-link">
                {" "}
                terms and conditions
              </a>
            </label>
          </div>

          {message && (
            <p className={isError ? "message-error" : "message-success"}>
              {message}
            </p>
          )}

          <div className="button-container">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="btn-base btn-cancel"
            >
              Cancel
            </button>
            <button type="submit" className="btn-base btn-register">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
