// frontend/src/index.js (Final Structure)

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // 👈 IMPORT AuthProvider

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter> 
        {/* 👈 WRAP WITH THE AUTH PROVIDER */}
        <AuthProvider> 
            <App />
        </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();