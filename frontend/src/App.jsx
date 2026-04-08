import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';

import TeacherDashboard from './pages/TeacherDashboard';
import Students from './pages/Students';
import Assignments from './pages/Assignments';
import MarksEntry from './pages/MarksEntry';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';

import StudentDashboard from './pages/StudentDashboard';
import StudentOverview from './pages/StudentOverview';
import StudentAnalytics from './pages/StudentAnalytics';
import StudentAttendance from './pages/StudentAttendance';
import StudentAssessments from './pages/StudentAssessments';
import StudentOutcomes from './pages/StudentOutcomes';

import Assessment from './components/Assessment'; // ✅ IMPORTANT

import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';

import './styles/global.css';

const App = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Teacher Routes */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="TEACHER">
              <TeacherDashboard showToast={showToast} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Analytics />} />
          <Route path="students" element={<Students showToast={showToast} />} />
          <Route path="assignments" element={<Assignments showToast={showToast} />} />
          <Route path="assignments/:id" element={<MarksEntry showToast={showToast} />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        {/* Student Routes */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentOverview />} />
          <Route path="analytics" element={<StudentAnalytics />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="assessments" element={<StudentAssessments />} />

          {/* ✅ FIXED ROUTE (VERY IMPORTANT) */}
          <Route path="assessment/:id" element={<Assessment />} />

          <Route path="outcomes" element={<StudentOutcomes />} />
        </Route>

        {/* Reports */}
        <Route
          path="/reports"
          element={
            <ProtectedRoute role="TEACHER">
              <Reports />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Toast toasts={toasts} remove={removeToast} />
    </Router>
  );
};

export default App;