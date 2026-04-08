import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../styles/dashboard.css';
import { Outlet } from 'react-router-dom';

const TeacherDashboard = ({ showToast }) => {

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <Outlet context={{ showToast }} />
      </div>
    </div>
  );
};

export default TeacherDashboard;