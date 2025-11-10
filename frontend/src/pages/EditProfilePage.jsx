import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext.jsx';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export default function EditProfilePage() {
  const { token } = useAuth();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/profile/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (mounted && res.data) {
          setFullName(res.data.fullName || '');
          setPhone(res.data.phone || '');
        }
      } catch (e) {
        setError('Failed to load profile');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [token]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    try {
      await axios.put(
        `${API_BASE}/api/profile`,
        { fullName, phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(true);
    } catch (e) {
      setError('Failed to update profile');
    }
  };

  if (loading) return <div className="container"><p style={{color: 'var(--text-light)'}}>Loading...</p></div>;

  return (
    <div>
      <h2 className="page-title">Edit Profile</h2>
      <div className="card">
        <div className="card-body">
          <form onSubmit={onSubmit} className="form" style={{ maxWidth: '100%' }}>
            <input className="input" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <input className="input" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            {error && <div className="error">{error}</div>}
            {success && <div className="success">Saved!</div>}
            <button className="btn btn-primary" type="submit">Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}
