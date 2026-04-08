import React from 'react';

const AssessmentHistory = ({ assessments }) => (
  <div className="assessment-section">
    <h3>Assessment History</h3>
    <div className="table-responsive">
      <table className="assessment-table">
        <thead>
          <tr>
            <th>Assessment Name</th>
            <th>Subject</th>
            <th>Marks Obtained</th>
            <th>Total Marks</th>
            <th>Percentage</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {assessments.map((a, idx) => (
            <tr key={idx}>
              <td>{a.name}</td>
              <td>{a.subject}</td>
              <td>{a.obtained}</td>
              <td>{a.total}</td>
              <td>{a.percentage}%</td>
              <td>
                <span
                  className={
                    a.status === 'Pass' ? 'badge-pass' : 'badge-fail'
                  }
                >
                  {a.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AssessmentHistory;