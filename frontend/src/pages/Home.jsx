import React from 'react';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="home-navbar">
        <div className="logo" style={{ fontWeight: '600', fontSize: '1.25rem' }}>EduTrack Pro</div>
        <div className="nav-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/signup')}>Signup</button>
        </div>
      </nav>

      <section className="home-hero">
        <h1>EduTrack Pro</h1>
        <p className="subtitle">Web-Based Platform for Tracking and Managing Student Learning Outcomes</p>
        <p>
          Teachers can create assignments and evaluate students. Students can track performance and improvement areas.
        </p>
        <div className="home-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/signup')}>Signup</button>
        </div>
      </section>

      <section className="home-features">
        <div className="home-feature">
          <h3>Assignment Management</h3>
          <p>Create, upload and manage assignments with ease.</p>
        </div>
        <div className="home-feature">
          <h3>Performance Analytics</h3>
          <p>Visualize student scores and class averages over time.</p>
        </div>
        <div className="home-feature">
          <h3>Learning Outcome Tracking</h3>
          <p>Monitor progress and identify areas for improvement.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;