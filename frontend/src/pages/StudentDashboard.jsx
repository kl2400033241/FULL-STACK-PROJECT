import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import '../styles/StudentDashboard.css';

const StudentDashboard = () => (
  <div className="dashboard">
    <Sidebar />
    <div className="main-content">
      <Navbar />
      <div className="dashboard-wrapper">
        <Outlet />
      </div>
    </div>
  </div>
);

export default StudentDashboard;
