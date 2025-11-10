import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export default function ProfileSetupPage() {
  const [fullName, setFullName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { token } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.put(
        `${API_BASE}/api/profile`,
        { fullName, shippingAddress, billingAddress, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/');
    } catch (e) {
      setError('Failed to save profile');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Complete Your Profile</h1>
        <form onSubmit={onSubmit} className="form">
          <input className="input" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <input className="input" placeholder="Shipping Address" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} />
          <input className="input" placeholder="Billing Address" value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} />
          <input className="input" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          {error && <div className="error">{error}</div>}
          <button className="btn btn-primary" type="submit">Save Profile</button>
        </form>
      </div>
    </div>
  );
}
