import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../styles/dashboard.css';
import API from '../services/api';

const Reports = () => {

  const [assignments, setAssignments] = useState([]);
  const [marks, setMarks] = useState([]);
  const [users, setUsers] = useState([]); // ✅ NEW
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const subRes = await API.get('/submissions');
      const assRes = await API.get('/assignments');
      const userRes = await API.get('/users'); // ✅ NEW

      setMarks(subRes.data);
      setAssignments(assRes.data);
      setUsers(userRes.data); // ✅ NEW

      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ CREATE USER MAP
  const userMap = Object.fromEntries(
    users.map(u => [String(u.id), u.name])
  );

  // 📊 Performance level
  const perfLevel = pct => {
    if (pct > 85) return 'Excellent';
    if (pct >= 70) return 'Good';
    if (pct >= 50) return 'Average';
    return 'Needs Improvement';
  };

  // 📊 CLASS SUMMARY
  const classSummary = () => {

    const totalAssignments = assignments.length;

    const allScores = marks.map(m => {
      const a = assignments.find(a => a.id == m.assignmentId);
      const total = a?.totalMarks || 0;
      return total > 0 ? (m.marks / total) * 100 : 0;
    });

    const classAvg = allScores.length
      ? (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(2)
      : 0;

    let topStudent = '-';
    let scoresByStudent = {};

    marks.forEach(m => {
      const a = assignments.find(a => a.id == m.assignmentId);
      const total = a?.totalMarks || 0;
      const pct = total > 0 ? (m.marks / total) * 100 : 0;

      scoresByStudent[m.studentId] = scoresByStudent[m.studentId] || [];
      scoresByStudent[m.studentId].push(pct);
    });

    let topAvg = -1;

    Object.entries(scoresByStudent).forEach(([sid, arr]) => {
      const avg = arr.reduce((a, b) => a + b, 0) / arr.length;

      if (avg > topAvg) {
        topAvg = avg;
        topStudent = userMap[sid] || "Student " + sid; // ✅ FIXED
      }
    });

    const belowCount = Object.values(scoresByStudent).filter(arr => {
      const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
      return avg < 50;
    }).length;

    return {
      totalAssignments,
      classAvg,
      topStudent,
      belowCount
    };
  };

  // 📊 STUDENT REPORT
  const studentReports = () => {

    const map = {};

    marks.forEach(m => {
      const a = assignments.find(a => a.id == m.assignmentId);
      const total = a?.totalMarks || 0;
      const pct = total > 0 ? (m.marks / total) * 100 : 0;

      map[m.studentId] = map[m.studentId] || [];
      map[m.studentId].push(pct);
    });

    return Object.keys(map).map(id => {
      const arr = map[id];
      const avg = arr.length
        ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2)
        : 0;

      return {
        name: userMap[id] || "Student " + id, // ✅ FIXED
        totalAssign: arr.length,
        avg,
        level: perfLevel(avg)
      };
    });
  };

  // 📊 ASSIGNMENT REPORT
  const assignmentReports = () => {

    return assignments.map(a => {
      const these = marks.filter(m => m.assignmentId == a.id);

      const scores = these.map(m => {
        const total = a.totalMarks || 0;
        return total > 0 ? (m.marks / total) * 100 : 0;
      });

      const avg = scores.length
        ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
        : 0;

      const high = scores.length ? Math.max(...scores).toFixed(2) : 0;
      const low = scores.length ? Math.min(...scores).toFixed(2) : 0;

      return {
        title: a.title,
        avg,
        high,
        low
      };
    });
  };

  const cs = classSummary();
  const sr = studentReports();
  const ar = assignmentReports();

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        {loading && <p>Loading...</p>}

        {!loading && (
          <>
            <h2 className="page-title">Reports 📊</h2>

            <div className="form-grid">

              <div className="card">
                <h4>Total Assignments</h4>
                <p>{cs.totalAssignments}</p>
              </div>

              <div className="card">
                <h4>Class Average %</h4>
                <p>{cs.classAvg}</p>
              </div>

              <div className="card">
                <h4>Top Performer</h4>
                <p>{cs.topStudent}</p>
              </div>

              <div className="card">
                <h4>Below 50%</h4>
                <p>{cs.belowCount}</p>
              </div>

            </div>

            <h3 className="page-title" style={{ marginTop: '24px' }}>
              Student-wise Report
            </h3>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Total Assign</th>
                    <th>Average %</th>
                    <th>Level</th>
                  </tr>
                </thead>

                <tbody>
                  {sr.map((r, i) => (
                    <tr key={i}>
                      <td>{r.name}</td>
                      <td>{r.totalAssign}</td>
                      <td>{r.avg}</td>
                      <td>{r.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="page-title" style={{ marginTop: '24px' }}>
              Assignment Breakdown
            </h3>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Assignment</th>
                    <th>Avg %</th>
                    <th>High %</th>
                    <th>Low %</th>
                  </tr>
                </thead>

                <tbody>
                  {ar.map((a, i) => (
                    <tr key={i}>
                      <td>{a.title}</td>
                      <td>{a.avg}</td>
                      <td>{a.high}</td>
                      <td>{a.low}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </>
        )}
      </div>
    </div>
  );
};

export default Reports;