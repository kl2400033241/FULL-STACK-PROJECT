import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/StudentDashboard.css";

const Assessment = () => {

  const { id } = useParams(); // assignmentId

  const [assignment, setAssignment] = useState(null);

  useEffect(() => {
    fetchAssignment();
  }, []);

  const fetchAssignment = async () => {
    const res = await API.get("/assignments");
    const found = res.data.find(a => String(a.id) === String(id));
    setAssignment(found);
  };

  const handleUpload = async (file) => {

    // 🔥 NO studentId here anymore
    await API.post("/submissions", {
      assignmentId: id,
      fileUrl: file.name,
      marks: 0,
      feedback: ""
    });

    alert("Submitted successfully");
  };

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    handleUpload(file);
  };

  if (!assignment) return <p>Loading...</p>;

  return (
    <div className="section-container">

      <h3>{assignment.title}</h3>
      <p>Subject: {assignment.subject}</p>
      <p>Total Marks: {assignment.totalMarks}</p>

      <input type="file" onChange={onFileChange} />

    </div>
  );
};

export default Assessment;