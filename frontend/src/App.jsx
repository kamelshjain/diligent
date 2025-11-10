import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { CartProvider } from './contexts/CartContext.jsx';
import Header from './components/Header.jsx';
import ProtectedOutlet from './components/ProtectedOutlet.jsx';
import AccountLayout from './layouts/AccountLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductDetailsPage from './pages/ProductDetailsPage.jsx';
import CartPage from './pages/CartPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import ProfileSetupPage from './pages/ProfileSetupPage.jsx';
import EditProfilePage from './pages/EditProfilePage.jsx';
import EditAddressPage from './pages/EditAddressPage.jsx';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile-setup" element={<ProfileSetupPage />} />
          <Route path="/account" element={<ProtectedOutlet />}>
            <Route element={<AccountLayout />}>
              <Route path="profile" element={<EditProfilePage />} />
              <Route path="address" element={<EditAddressPage />} />
            </Route>
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

