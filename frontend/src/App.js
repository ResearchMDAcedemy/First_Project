// src/App.js
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import './App.css';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

import Header from './components/Header';
import Register from './components/Register';
import Login from './components/Login';
import Home from './components/Home';
import CourseDetailRouter from './components/CourseDetailRouter'; // new
import PaymentPage from './components/PaymentPage'; // your existing payment page

const stripePromise = loadStripe('pk_test_51SL4jrB6Ds4z2CNb7RIKoNI19Fs5jM7MrKJJQIJUsADfdh3a0aQ9F0dxJKuSxy7ANLnD7AqajoU1YmdHMNs5hZIy00QDgasa29');


// Wrap your app or payment page with <Elements stripe={stripePromise}>


const Notification = ({ message, type, onClose }) => {
  if (!message) return null;
  const base = { position: 'fixed', top: 20, right: 20, padding: '15px 25px', borderRadius: 8, color: 'white', fontWeight: 'bold', zIndex: 3000, cursor: 'pointer' };
  const types = { success: { backgroundColor: '#28a745' }, error: { backgroundColor: '#dc3545' }, info: { backgroundColor: '#007bff' } };
  return <div style={{ ...base, ...types[type] }} onClick={onClose}>{message}</div>;
};

function App() {
  const { isAuthenticated, logout, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [notification, setNotification] = useState({ message: null, type: 'info' });

  const showNotification = (msg, type='info', duration=3000) => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification({ message: null, type: 'info' }), duration);
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0,0);
    }
  }, [location]);

  const handleLogout = () => {
  // 1. Clear course-related localStorage
  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("paid_course_") || key.startsWith("progress_course_")) {
      localStorage.removeItem(key);
    }
  });
  // 2. Your existing logout workflow
  logout();
  showNotification('Logged out.', 'info');
  navigate('/');
};

  if (loading) {
    return <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}>Checking authentication…</div>;
  }

  return (
    <Elements stripe={stripePromise}>
      <div className="App">
        <Notification message={notification.message} type={notification.type} onClose={() => setNotification({message:null,type:'info'})} />
        <Header navigate={navigate} isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <main style={{ paddingTop:60, minHeight:'calc(100vh - 100px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login showNotification={showNotification} onCancel={() => navigate('/')} />} />
            {/* Unified dynamic route */}
            <Route 
              path="/courses/:courseId" 
              element={<CourseDetailRouter isLoggedIn={isAuthenticated} />} 
            />
            <Route 
              path="/payment/:courseId" 
              element={isAuthenticated 
                ? <PaymentPage showNotification={showNotification} /> 
                : <Login showNotification={showNotification} onCancel={() => navigate('/')} redirectPath={location.pathname} />
              } 
            />
            <Route path="*" element={<div style={{textAlign:'center',padding:100}}><h1>404: Not Found</h1></div>} />
          </Routes>
        </main>
        <footer style={{textAlign:'center',padding:'20px 0',backgroundColor:'black',color:'#555'}}>
          © 2025 ResearchMDAcedemy. All rights reserved.
        </footer>
      </div>
    </Elements>
  );
}

export default App;
