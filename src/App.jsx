import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Home from './components/Home';
import Dashboard from './pages/Dashboard';
import AllShipment from './shipment/AllShipment';
import InDashboard from './pages/Invoices & Billing/InDashboard';
import WareHouse from './components/warehouse/WareHouse';
import NewInvoice from './pages/newinvoice/NewInvoice';


export default function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route 
        path="/" 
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
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/analytics" element={<Home />} />
      <Route path="/calendar" element={<Home />} />
      <Route path="/shipments" element={<AllShipment />} />
      <Route path="/tracking" element={<Home />} />
      <Route path="/warehouse" element={<WareHouse />} />
      <Route path="/fleets" element={<Home />} />
      <Route path="/drivers" element={<Home />} />
      <Route path="/invoices" element={<InDashboard/>} />
      <Route path="/newshipment" element={<NewInvoice/>} />
    </Routes>
  );
}