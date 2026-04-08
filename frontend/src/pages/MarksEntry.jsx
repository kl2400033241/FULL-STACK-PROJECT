import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';

const MarksEntry = ({ showToast }) => {

  const { id } = useParams();
  const [submissions, setSubmissions] = useState([]);
  const [marksMap, setMarksMap] = useState({});

  useEffect(() => {
    fetchSubmissions();
  }, [id]);

  const fetchSubmissions = async () => {
    try {
      const res = await API.get('/submissions');

      const filtered = res.data.filter(
        s => String(s.assignmentId) === String(id)
      );

      setSubmissions(filtered);

      const map = {};
      filtered.forEach(s => {
        map[String(s.id)] = s.marks ?? '';
      });
      setMarksMap(map);

    } catch (err) {
      console.log(err);
    }
  };

  const change = (submissionId, value) => {
    setMarksMap(prev => ({
      ...prev,
      [String(submissionId)]: value
    }));
  };

  const saveOne = async (submissionId) => {
    try {
      const val = marksMap[String(submissionId)];

      await API.put(`/submissions/${submissionId}`, {
        marks: val === '' ? 0 : Number(val),
        feedback: ""
      });

      showToast && showToast('Marks saved');

      fetchSubmissions();

    } catch (err) {
      console.log(err);
      showToast && showToast("Save failed ❌");
    }
  };

  // ✅ SIMPLE & FINAL FILE OPEN FUNCTION
 const openFile = (fileUrl) => {
  if (!fileUrl) {
    alert("No file available ❌");
    return;
  }

  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = "student-answer.pdf"; // file name
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  if (!submissions || submissions.length === 0) {
    return (
      <div>
        <h3 className="page-title">Assignment {id} - Enter Marks</h3>
        <div className="empty-state">
          <div className="icon">📝</div>
          <p>No submissions yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="page-title">Assignment {id} - Enter Marks</h3>

      <div className="card">
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Assignment</th>
                <th>File</th>
                <th>Marks</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {submissions.map(sub => (
                <tr key={sub.id}>

                  <td>{sub.studentId}</td>

                  <td>{sub.assignmentId}</td>

                  {/* ✅ FILE VIEW */}
                  <td>
                    {sub.fileUrl ? (
                      <button
                        className="btn-primary"
                        onClick={() => openFile(sub.fileUrl)}
                      >
                        View Answer 📄
                      </button>
                    ) : (
                      "No File"
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      value={marksMap[String(sub.id)] ?? ''}
                      onChange={e => change(sub.id, e.target.value)}
                    />
                  </td>

                  <td>
                    <button
                      className="btn-primary"
                      onClick={() => saveOne(sub.id)}
                    >
                      Save
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
};

export default MarksEntry;