import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/dashboard.css';

const Sidebar = () => {
  const role = localStorage.getItem("role"); // ✅ FIX

  return (
    <div className="sidebar">
      {role === 'TEACHER' && (
        <>
          <NavLink to="/teacher" end>Overview</NavLink>
          <NavLink to="/teacher/students">Students</NavLink>
          <NavLink to="/teacher/assignments">Assignments</NavLink>
          <NavLink to="/teacher/analytics">Analytics</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </>
      )}
      {role === 'STUDENT' && (
        <>
          <NavLink to="/student" end>Overview</NavLink>
          <NavLink to="/student/analytics">Analytics</NavLink>
          <NavLink to="/student/attendance">Attendance</NavLink>
          <NavLink to="/student/assessments">Assessments</NavLink>
          <NavLink to="/student/outcomes">Learning Outcomes</NavLink>
        </>
      )}
    </div>
  );
};

export default Sidebar;