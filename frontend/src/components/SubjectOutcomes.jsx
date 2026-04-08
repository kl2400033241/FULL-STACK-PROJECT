import React from 'react';

const SubjectOutcomes = ({ subjects, getProgressColor }) => (
  <div className="subjects-section">
    <h3>Subject-wise Learning Outcomes</h3>
    <div className="subjects-grid">
      {subjects.map((s) => (
        <div className="subject-card" key={s.name}>
          <h4>{s.name}</h4>
          <div className="progress-bar">
            <div
              className={`progress ${getProgressColor(s.score)}`}
              style={{ width: `${s.score}%` }}
            ></div>
          </div>
          <p>
            <strong>Score:</strong> {s.score}%
          </p>
          <p>
            <strong>Last Assessment:</strong> {s.lastAssessmentScore}
          </p>
          <p>
            <strong>Feedback:</strong> {s.feedback}
          </p>
          <span
            className={`status-badge ${
              s.status === 'Excellent'
                ? 'status-excellent'
                : s.status === 'Good'
                ? 'status-good'
                : 'status-needs'
            }`}
          >
            {s.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default SubjectOutcomes;