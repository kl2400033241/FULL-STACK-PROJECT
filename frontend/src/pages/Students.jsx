import React, { useState, useEffect } from 'react';
import API from '../services/api';

const Students = ({ showToast }) => {

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    fetchStudents();
  }, []);

  // ✅ Fetch from /students (Student table) — has correct student IDs
  const fetchStudents = async () => {
    try {
      const res = await API.get('/students');
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleAttendance = (id, status) => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  // ✅ Save attendance using student table IDs
  const saveAttendance = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];

      const payload = Object.keys(attendance).map(id => ({
        studentId: parseInt(id), // ✅ now this is the real student table ID
        date: today,
        status: attendance[id]
      }));

      if (payload.length === 0) {
        showToast && showToast("No attendance selected ❌");
        return;
      }

      await API.post('/attendance', payload);
      showToast && showToast("Attendance saved ✅");
      setAttendance({});

    } catch (err) {
      console.log(err);
      showToast && showToast("Error saving attendance ❌");
    }
  };

  return (
    <div className="card">
      <h3 className="page-title">Student Attendance</h3>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.className}</td>
                  <td>
                    <select
                      value={attendance[s.id] || ""}
                      onChange={(e) => handleAttendance(s.id, e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={saveAttendance} style={{ marginTop: "10px" }}>
            Save Attendance
          </button>
        </>
      )}
    </div>
  );
};

export default Students;
