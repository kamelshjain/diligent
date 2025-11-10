import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useCart } from '../contexts/CartContext.jsx';

export default function Header() {
  const { isLoggedIn, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container inner">
        <div className="brand"><Link className="navlink" to="/">Shop</Link></div>
        <div className="nav-links">
          <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/">Home</NavLink>
          <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/cart">
            Cart <span className="badge">{cartItems.reduce((sum, i) => sum + i.quantity, 0)}</span>
          </NavLink>
          <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/profile-setup">Profile Setup</NavLink>
          {isLoggedIn ? (
            <button className="btn" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/login">Login</NavLink>
              <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/signup">Signup</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
