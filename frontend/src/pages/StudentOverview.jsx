import React, { useState, useEffect } from 'react';
import StudentHeader from '../components/StudentHeader';
import SummaryCards from '../components/SummaryCards';
import API from '../services/api';

const StudentOverview = () => {

  const user = JSON.parse(localStorage.getItem('currentUser')) || {};
  const studentName = user.name || 'Student'; // ✅ name is now stored on login
  const studentId = user.studentId || user.id; // ✅ use real student table ID

  const [submissions, setSubmissions] = useState([]);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const subRes = await API.get('/submissions');
      const assRes = await API.get('/assignments');
      setSubmissions(subRes.data);
      setAssignments(assRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  const assignmentMap = Object.fromEntries(
    assignments.map(a => [String(a.id), a])
  );

  // ✅ Filter by studentId (student table ID)
  const graded = submissions.filter(
    s => String(s.studentId) === String(studentId) && s.marks != null
  );

  const subjects = [];
  graded.forEach(rec => {
    const a = assignmentMap[String(rec.assignmentId)] || {};
    const subject = a.subject || 'General';
    const total = a.totalMarks || 0;
    const marks = rec.marks || 0;
    const pct = total > 0 ? (marks / total) * 100 : 0;
    const existing = subjects.find(s => s.name === subject);
    if (existing) {
      existing.scoreSum += pct;
      existing.count += 1;
    } else {
      subjects.push({ name: subject, scoreSum: pct, count: 1 });
    }
  });

  const subjList = subjects.map(s => ({
    name: s.name,
    score: (s.scoreSum / s.count).toFixed(0)
  }));

  const overallPercent = graded.length
    ? (
        graded.reduce((acc, rec) => {
          const total = (assignmentMap[String(rec.assignmentId)] || {}).totalMarks || 0;
          const marks = rec.marks || 0;
          return acc + (total > 0 ? (marks / total) * 100 : 0);
        }, 0) / graded.length
      ).toFixed(0)
    : 0;

  let academicLevel = '';
  if (overallPercent < 50) academicLevel = 'Beginner';
  else if (overallPercent < 75) academicLevel = 'Intermediate';
  else academicLevel = 'Advanced';

  const attendance = 94;
  const avgScore = overallPercent;
  const totalSubjects = subjList.length;
  const completedAssessments = graded.length;

  if (assignments.length === 0) {
    return (
      <div className="section-container">
        <p>No academic data available yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="section-container">
        <StudentHeader
          studentName={studentName}
          overallPercent={overallPercent}
          academicLevel={academicLevel}
        />
      </div>

      <div className="section-container">
        <SummaryCards
          totalSubjects={totalSubjects}
          completedAssessments={completedAssessments}
          averageScore={avgScore}
          attendance={attendance}
        />
      </div>

      <div className="section-container">
        <h3>Subject Performance 📘</h3>
        {subjList.length > 0 ? (
          <ul>
            {subjList.map((s, i) => (
              <li key={i}>{s.name} → {s.score}%</li>
            ))}
          </ul>
        ) : (
          <p>No subject data yet</p>
        )}
      </div>
    </>
  );
};

export default StudentOverview;
