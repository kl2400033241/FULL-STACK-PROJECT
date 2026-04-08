import React from 'react';
import { getData } from '../utils/storage';

const LearningOutcomes = () => {
  const courseOutcomes = getData('courseOutcomes');
  const assignments = getData('assignments');
  const submissions = getData('submissions');

  // build map of assignments by courseOutcomeId
  const coMap = {};
  courseOutcomes.forEach(co => {
    coMap[String(co.id)] = { code: co.code, description: co.description, sum: 0, count: 0 };
  });

  // consider only graded submissions
  const graded = submissions.filter(s => s.graded === true && s.marksObtained != null);

  graded.forEach(s => {
    const a = assignments.find(x => String(x.id) === String(s.assignmentId)) || {};
    const coId = a.courseOutcomeId ? String(a.courseOutcomeId) : null;
    const total = s.totalMarks || a.totalMarks || 0;
    const marks = s.marksObtained != null ? +s.marksObtained : null;
    if (coId && marks != null && total > 0) {
      if (!coMap[coId]) {
        coMap[coId] = { code: `CO?`, description: '', sum: 0, count: 0 };
      }
      const pct = (marks/total)*100;
      coMap[coId].sum += pct;
      coMap[coId].count += 1;
    }
  });

  const rows = Object.keys(coMap).map(k=>{
    const item = coMap[k];
    const avg = item.count ? +(item.sum/item.count).toFixed(2) : null;
    const attained = avg != null ? (avg >= 60) : null;
    return { id: k, code: item.code, description: item.description, avg, attained };
  });

  if (rows.length === 0) {
    return (
      <div className="section-container">
        <p>No course outcomes or graded data available.</p>
      </div>
    );
  }

  return (
    <div className="section-container">
      <h3>Learning Outcomes</h3>
      <div className="table-responsive">
        <table>
          <thead>
            <tr><th>Course Outcome</th><th>Description</th><th>Average %</th><th>Attainment Status</th></tr>
          </thead>
          <tbody>
            {rows.map(r=> (
              <tr key={r.id}>
                <td>{r.code}</td>
                <td>{r.description}</td>
                <td>{r.avg != null ? `${r.avg}%` : '-'}</td>
                <td>{r.attained == null ? '-' : (r.attained ? 'Attained' : 'Not Attained')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LearningOutcomes;
