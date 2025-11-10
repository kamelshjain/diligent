import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

export default function AccountLayout() {
  return (
    <div className="account-layout">
      <aside className="sidebar">
        <h3>My Account</h3>
        <nav className="nav-links" style={{ display: 'grid', gap: 8 }}>
          <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/account/profile">Edit Profile</NavLink>
          <NavLink className={({isActive}) => `navlink${isActive ? ' active' : ''}`} to="/account/address">Edit Address</NavLink>
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
