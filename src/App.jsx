import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Home from './components/Home';
import Dashboard from './pages/Dashboard';

export default function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route 
        path="/dashboard" 
        element={
          <LoginPage 
            onLoginSuccess={() => navigate('/home')} 
            goToRegister={() => navigate('/register')}
          />
        } 
      />

      <Route 
        path="/register" 
        element={
          <RegisterPage 
            goToLogin={() => navigate('/')} 
            onRegisterSuccess={() => navigate('/home')}
          />
        } 
      />

      <Route path="/home" element={<Home />} />
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
      
      {/* Fallback routes for other sidebar links */}
      <Route path="/analytics" element={<Home />} />
      <Route path="/calendar" element={<Home />} />
      <Route path="/shipments" element={<Home />} />
      <Route path="/tracking" element={<Home />} />
      <Route path="/warehouse" element={<Home />} />
      <Route path="/fleets" element={<Home />} />
      <Route path="/drivers" element={<Home />} />
      <Route path="/invoices" element={<Home />} />
    </Routes>
  );
}