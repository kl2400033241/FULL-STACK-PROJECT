import React from 'react';

const StudentHeader = ({ studentName, overallPercent, academicLevel }) => (
  <div className="student-header">
    <div>
      <h2>Welcome back, {studentName}</h2>
      <p className="performance-level">Academic Level: {academicLevel}</p>
    </div>
    <div className="overall-performance">
      <h3>{overallPercent}%</h3>
      <p>Overall Performance</p>
    </div>
  </div>
);

export default StudentHeader;