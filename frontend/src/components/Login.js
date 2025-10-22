// src/components/Login.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import Auth context

// --- Styling Definitions (Matched to Register.js for consistency) ---
const loginContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  paddingTop: '50px',
  minHeight: 'calc(100vh - 60px)',
  backgroundColor: '#f4f7f6',
};

const formCardStyle = {
  backgroundColor: '#ffffff',
  padding: '40px',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '500px', // Slightly narrower than Register as it has fewer fields
};

const formRowStyle = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: '15px',
};

const labelStyle = {
  display: 'block',
  minWidth: '100px',
  fontWeight: '600',
  color: '#333',
  textAlign: 'right',
  paddingRight: '20px',
};

const inputWrapperStyle = {
  flexGrow: 1,
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  boxSizing: 'border-box',
  fontSize: '16px',
};

const buttonContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  marginTop: '30px',
};

const buttonStyle = {
  padding: '10px 25px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: 'bold',
  border: 'none',
  transition: 'background-color 0.3s',
};

const loginButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#0056b3',
  color: 'white',
};

const cancelButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#f4f4f4',
  color: '#333',
  border: '1px solid #ccc',
};

const errorStyle = {
  color: '#d9534f',
  textAlign: 'center',
  marginTop: '15px',
};

const successStyle = {
  color: '#5cb85c',
  textAlign: 'center',
  marginTop: '15px',
};


// --- Component Definition ---
const Login = ({ onCancel, showNotification, redirectPath = '/' }) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async e => {
    e.preventDefault();

    setMessage('');
    setIsError(false);
    setLoading(true);

    try {
      const success = await login(email, password);

      if (success) {
        if (showNotification) {
          showNotification('Login successful!', 'success');
        }
        setIsError(false);
        setMessage('Login successful! Redirecting...');
        setTimeout(() => {
          navigate(redirectPath, { replace: true });
        }, 500);
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (err) {
      console.error('Login Error:', err.message);
      setIsError(true);
      setMessage('Login failed. Please check your credentials.');
      setFormData({ ...formData, password: '' });
      if (showNotification) {
        showNotification('Login failed. Please check your credentials.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={loginContainerStyle}>
      <div style={formCardStyle}>
        <h2 style={{ textAlign: 'center', color: '#0056b3', marginBottom: '30px' }}>Researcher Login</h2>

        <form onSubmit={onSubmit}>
          {/* Email Field */}
          <div style={formRowStyle}>
            <label htmlFor="email" style={labelStyle}>Email ID:</label>
            <div style={inputWrapperStyle}>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={onChange}
                style={inputStyle}
                placeholder="example@research.com"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div style={formRowStyle}>
            <label htmlFor="password" style={labelStyle}>Password:</label>
            <div style={inputWrapperStyle}>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={onChange}
                style={inputStyle}
                placeholder="Your password"
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          {/* Status Message */}
          {message && (
            <p style={isError ? errorStyle : successStyle}>
              {message}
            </p>
          )}

          {/* Buttons */}
          <div style={buttonContainerStyle}>
            <button
              type="button"
              onClick={onCancel || (() => navigate('/'))}
              style={cancelButtonStyle}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" style={loginButtonStyle} disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
