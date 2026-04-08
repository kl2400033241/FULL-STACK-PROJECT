import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const StudentAssessments = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  // ✅ Use real student table ID for matching submissions
  const studentId = user.studentId || user.id;

  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetchAssignments();
    fetchSubmissions();
  }, []);

  const fetchAssignments = async () => {
    const res = await API.get("/assignments");
    setAssignments(res.data);
  };

  const fetchSubmissions = async () => {
    const res = await API.get("/submissions");
    setSubmissions(res.data);
  };

  const getSubmission = (assignmentId) => {
    return submissions.find(
      s =>
        String(s.assignmentId) === String(assignmentId) &&
        String(s.studentId) === String(studentId) // ✅ matches student table ID
    );
  };

  const openFile = (fileUrl) => {
    const newWindow = window.open();
    newWindow.document.write(
      `<iframe src="${fileUrl}" width="100%" height="100%"></iframe>`
    );
  };

  return (
    <div className="section-container">
      <h2>Assessments</h2>

      {assignments.length === 0 ? (
        <p>No assignments available.</p>
      ) : (
        assignments.map((a) => {
          const submission = getSubmission(a.id);

          return (
            <div key={a.id} className="card">
              <h4>{a.title}</h4>
              <p><strong>Subject:</strong> {a.subject}</p>
              <p><strong>Total Marks:</strong> {a.totalMarks}</p>

              {a.fileUrl && (
                <p>
                  <button onClick={() => openFile(a.fileUrl)}>
                    View Question Paper 📄
                  </button>
                </p>
              )}

              {submission ? (
                <>
                  <p>Status: Submitted ✅</p>
                  {submission.fileUrl && (
                    <p>
                      <button onClick={() => openFile(submission.fileUrl)}>
                        View Your Submission 📄
                      </button>
                    </p>
                  )}
                  <p>Marks: {submission.marks ?? "Not graded"} / {a.totalMarks}</p>
                </>
              ) : (
                <button
                  className="btn-primary"
                  onClick={() => navigate(`/student/assessment/${a.id}`)}
                >
                  Submit Assignment
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default StudentAssessments;
