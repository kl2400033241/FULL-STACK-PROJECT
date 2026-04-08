import React from 'react';

const StrengthsImprovement = ({ strengths, improvements }) => (
  <div className="strengths-section">
    <div className="strength-card">
      <h4>Strengths</h4>
      {strengths.length ? (
        <ul>
          {strengths.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : (
        <p>None</p>
      )}
    </div>
    <div className="strength-card">
      <h4>Needs Improvement</h4>
      {improvements.length ? (
        <ul>
          {improvements.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : (
        <p>None</p>
      )}
    </div>
  </div>
);

export default StrengthsImprovement;