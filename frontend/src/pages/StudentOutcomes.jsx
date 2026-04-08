import React, { useState, useEffect } from 'react';

const StudentOutcomes = () => {
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const email = user.email || '';
  const userId = user.id || email;

  const assignments = JSON.parse(localStorage.getItem('assignments')) || [];
  const assignmentMap = Object.fromEntries(assignments.map(a=>[String(a.id), a]));

  const [submissions, setSubmissions] = useState(() => JSON.parse(localStorage.getItem('submissions')) || []);
  useEffect(() => {
    const h = e => { if (e.key === 'submissions') setSubmissions(JSON.parse(e.newValue)||[]); };
    window.addEventListener('storage', h);
    return () => window.removeEventListener('storage', h);
  }, []);

  const graded = submissions.filter(s => (String(s.studentId)===String(userId) || String(s.studentEmail)===String(email)) && s.graded === true && s.marksObtained!=null);

  // calculate averages by course outcome id
  const coMap = {};
  graded.forEach(s=>{
    const a = assignmentMap[String(s.assignmentId)] || {};
    const coId = a.courseOutcomeId ? String(a.courseOutcomeId) : null;
    const total = s.totalMarks || a.totalMarks || 0;
    const marks = s.marksObtained != null ? +s.marksObtained : null;
    if (coId && marks != null && total>0) {
      if (!coMap[coId]) coMap[coId] = { code: a.courseOutcomeCode||'CO?', desc: a.courseOutcomeDesc||'', sum:0, count:0 };
      const pct = (marks/total)*100;
      coMap[coId].sum += pct;
      coMap[coId].count += 1;
    }
  });

  let rows = Object.keys(coMap).map(k=>{
    const item = coMap[k];
    const avg = item.count ? +(item.sum/item.count).toFixed(2) : null;
    const attained = avg != null ? (avg >= 60) : null;
    return { id: k, code: item.code, description: item.description, avg, attained };
  });
  // if there were graded submissions but none had a valid CO, show fallback
  if (rows.length === 0 && graded.length > 0) {
    const total = graded.reduce((acc, s)=>{
      const a = assignmentMap[String(s.assignmentId)] || {};
      const t = s.totalMarks || a.totalMarks || 0;
      const m = s.marksObtained != null ? +s.marksObtained : 0;
      return acc + (t>0 ? (m/t)*100 : 0);
    },0);
    const avg = +(total/graded.length).toFixed(2);
    const attained = avg >= 60;
    rows = [{ id:'none', code:'N/A', description:'No course outcome assigned', avg, attained }];
  }

  if (rows.length === 0) {
    return (
      <div className="section-container">
        <p>No graded assessments or course outcomes available.</p>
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
                <td>{r.avg!=null?`${r.avg}%`:'-'}</td>
                <td>{r.attained==null?'-':(r.attained?'Attained':'Not Attained')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentOutcomes;