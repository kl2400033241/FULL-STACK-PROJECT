import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import API from '../services/api';

const StudentAttendance = () => {

  const [attendance, setAttendance] = useState([]);

  const user = JSON.parse(localStorage.getItem('currentUser')) || {};

  // ✅ Use studentId (student table ID) if available, else fall back to userId
  const studentId = user.studentId || user.id;

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      // ✅ Use /attendance/student/{studentId} with the correct student table ID
      const res = await API.get(`/attendance/student/${studentId}`);
      setAttendance(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const total = attendance.length;
  const present = attendance.filter(a => a.status === "Present").length;
  const percent = total > 0 ? Math.round((present / total) * 100) : 0;

  const monthlyMap = {};

  attendance.forEach(a => {
    const month = new Date(a.date).toLocaleString('default', { month: 'short' });
    if (!monthlyMap[month]) monthlyMap[month] = { total: 0, present: 0 };
    monthlyMap[month].total++;
    if (a.status === "Present") monthlyMap[month].present++;
  });

  const monthly = Object.keys(monthlyMap).map(m => ({
    month: m,
    pct: Math.round((monthlyMap[m].present / monthlyMap[m].total) * 100)
  }));

  const chartData = {
    labels: monthly.map(m => m.month),
    datasets: [{
      label: 'Attendance %',
      data: monthly.map(m => m.pct)
    }]
  };

  return (
    <div className="card">
      <h3>My Attendance</h3>

      {total === 0 ? (
        <p>No attendance records</p>
      ) : (
        <>
          <p>Overall: {percent}%</p>

          <div style={{ marginTop: "20px" }}>
            <h4>Attendance Records</h4>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map(a => (
                  <tr key={a.id}>
                    <td>{a.date}</td>
                    <td style={{ color: a.status === "Present" ? "green" : "red" }}>
                      {a.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {monthly.length > 0 && (
            <div style={{ marginTop: "20px" }}>
              <h4>Monthly Chart</h4>
              <Bar data={chartData} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default StudentAttendance;
