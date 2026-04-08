import React from 'react';

const SummaryCards = ({ totalSubjects, completedAssessments, averageScore, attendance }) => (
  <div className="cards-grid">
    <div className="stat-card">
      <div className="stat-icon">📘</div>
      <h4>Total Subjects</h4>
      <p>{totalSubjects}</p>
    </div>
    <div className="stat-card">
      <div className="stat-icon">📝</div>
      <h4>Completed Assessments</h4>
      <p>{completedAssessments}</p>
    </div>
    <div className="stat-card">
      <div className="stat-icon">🎯</div>
      <h4>Average Score</h4>
      <p>{averageScore}%</p>
    </div>
    <div className="stat-card">
      <div className="stat-icon">📅</div>
      <h4>Attendance %</h4>
      <p>{attendance}%</p>
    </div>
  </div>
);

export default SummaryCards;