import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './common.css';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to={currentUser ? "/" : "/login"}>Liveora</Link>
      </div>
      <div className="nav-links">
        {currentUser ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/explore">Explore</Link>
            <Link to="/contact">Contact</Link>
            <Link to={currentUser.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link>
            <span className="nav-user-email">Hi, {currentUser.email.split('@')[0]}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/signup" className="btn-signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
