import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import API from "../services/api";

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler
);

const StudentAnalytics = () => {

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  // ✅ Use studentId (student table ID) — directly maps to submission records
  const studentId = user.studentId || user.id;

  const [data, setData] = useState({ labels: [], marks: [] });

  useEffect(() => {
    // ✅ Use /analytics/student/{studentId} with real student table ID
    API.get(`/analytics/student/${studentId}`)
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, [studentId]);

  const lineData = {
    labels: data.labels,
    datasets: [{
      label: "Marks Trend",
      data: data.marks,
      borderColor: "#4364f7",
      backgroundColor: "rgba(67,100,247,0.2)",
      fill: true,
      tension: 0.4,
    }]
  };

  const barData = {
    labels: data.labels,
    datasets: [{
      label: "Marks",
      data: data.marks,
    }]
  };

  const strengths = data.labels.filter((_, i) => data.marks[i] >= 70);
  const improvements = data.labels.filter((_, i) => data.marks[i] < 40);

  if (!data.marks || data.marks.length === 0) {
    return (
      <div className="section-container">
        <p>No performance data available.</p>
      </div>
    );
  }

  return (
    <>
      <div className="section-container">
        <h3>Your Performance Trend 📈</h3>
        <Line data={lineData} />
      </div>

      <div className="section-container">
        <h3>Marks Comparison 📊</h3>
        <Bar data={barData} />
      </div>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        <div className="card" style={{ flex: 1, background: "#e8f5e9" }}>
          <h3>💪 Strengths</h3>
          {strengths.length > 0 ? (
            <ul>{strengths.map((item, i) => <li key={i}>{item}</li>)}</ul>
          ) : (
            <p>No strong areas yet</p>
          )}
        </div>

        <div className="card" style={{ flex: 1, background: "#ffebee" }}>
          <h3>⚠️ Needs Improvement</h3>
          {improvements.length > 0 ? (
            <ul>{improvements.map((item, i) => <li key={i}>{item}</li>)}</ul>
          ) : (
            <p>Great! No weak areas 🎉</p>
          )}
        </div>
      </div>

      <div className="section-container">
        <h3>Insights</h3>
        {data.marks.some(m => m < 40) ? (
          <p style={{ color: "red" }}>⚠️ You need improvement in some assignments</p>
        ) : (
          <p style={{ color: "green" }}>✅ Good performance! Keep it up</p>
        )}
      </div>
    </>
  );
};

export default StudentAnalytics;
