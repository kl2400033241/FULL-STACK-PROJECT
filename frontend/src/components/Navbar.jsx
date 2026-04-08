import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser')) || {};

  const logout = () => {
    localStorage.removeItem('currentUser');
    // also remove legacy 'user' in case older sessions exist
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="navbar">
      <div>EduTrack Pro</div>
      <div className="user-info">
        <span>{user.email}</span>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;