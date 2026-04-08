import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { getData, saveData } from '../utils/storage';

const Assignments = ({ showToast }) => {

  const [assignments, setAssignments] = useState([]);
  const [courseOutcomes, setCourseOutcomes] = useState(() => getData('courseOutcomes') || []);

  const [title, setTitle] = useState('');
  const [selectedOutcome, setSelectedOutcome] = useState('');
  const [subject, setSubject] = useState('');
  const [cls, setCls] = useState('');
  const [total, setTotal] = useState('');
  const [due, setDue] = useState('');

  const [fileName, setFileName] = useState('');
  const [fileData, setFileData] = useState('');

  const navigate = useNavigate();

  // ✅ FETCH ASSIGNMENTS
  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const res = await API.get('/assignments');
      setAssignments(res.data);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  // ✅ DELETE
  const deleteAssignment = async (id, e) => {
    e.stopPropagation();

    try {
      await API.delete(`/assignments/${id}`);
      setAssignments(prev => prev.filter(a => a.id !== id));
      showToast && showToast("Assignment deleted ✅");
    } catch (err) {
      console.log(err);
      showToast && showToast("Delete failed ❌");
    }
  };

  // SAVE COURSE OUTCOMES
  useEffect(() => {
    saveData('courseOutcomes', courseOutcomes);
  }, [courseOutcomes]);

  // FILE HANDLER
  const handleFileChange = e => {
    const file = e.target.files[0];
    if (!file) {
      setFileName('');
      setFileData('');
      return;
    }

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      setFileData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ✅ CREATE ASSIGNMENT
  const add = async (e) => {
    e.preventDefault();

    if (!title || !subject || !cls || !total || !due) {
      showToast && showToast("Fill all required fields ❌");
      return;
    }

    try {
      const res = await API.post('/assignments', {
        title,
        subject,
        className: cls,
        totalMarks: Number(total),
        dueDate: due,
        fileUrl: fileData
      });

      setAssignments(prev => [...prev, res.data]);

      showToast && showToast('Assignment created ✅');

      // reset
      setTitle('');
      setSubject('');
      setCls('');
      setTotal('');
      setDue('');
      setFileName('');
      setFileData('');
      setSelectedOutcome('');
      e.target.reset();

    } catch (err) {
      console.log("Create error:", err);
      showToast && showToast("Create failed ❌");
    }
  };

  const open = id => {
    navigate(`/teacher/assignments/${id}`);
  };

  return (
    <>
      {/* CREATE */}
      <div className="card">
        <h3 className="page-title">New Assignment</h3>

        <form onSubmit={add} className="form-grid">
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
          <input placeholder="Class" value={cls} onChange={e => setCls(e.target.value)} />
          <input type="number" placeholder="Total Marks" value={total} onChange={e => setTotal(e.target.value)} />
          <input type="date" value={due} onChange={e => setDue(e.target.value)} />

          <input type="file" onChange={handleFileChange} />
          {fileName && <small>{fileName}</small>}

          <button className="btn-primary" type="submit">Create</button>
        </form>
      </div>

      {/* LIST */}
      <div className="card">
        <h3 className="page-title">Assignments</h3>

        {assignments.length === 0 ? (
          <p>No assignments yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Subject</th>
                <th>Class</th>
                <th>Total</th>
                <th>Due</th>
                <th>File</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map(a => (
                <tr key={a.id} onClick={() => open(a.id)} style={{ cursor: 'pointer' }}>
                  <td>{a.title}</td>
                  <td>{a.subject}</td>
                  <td>{a.className}</td>
                  <td>{a.totalMarks}</td>
                  <td>{a.dueDate}</td>

                  {/* 🔥 FIXED FILE VIEW */}
                  <td>
                    {a.fileUrl ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const newWindow = window.open();
                          newWindow.document.write(
                            `<iframe src="${a.fileUrl}" width="100%" height="100%"></iframe>`
                          );
                        }}
                      >
                        View File
                      </button>
                    ) : "No File"}
                  </td>

                  <td>
                    <button
                      className="btn-danger"
                      onClick={(e) => deleteAssignment(a.id, e)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default Assignments;