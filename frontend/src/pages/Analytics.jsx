import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Bar, Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Analytics = () => {

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  if (user.role !== "TEACHER") {
    return <p>Access Denied ❌</p>;
  }

  const [barData, setBarData] = useState(null);
  const [pieData, setPieData] = useState(null);
  const [labels, setLabels] = useState([]);
  const [averages, setAverages] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/analytics");

      // 🔥 FIX: use students instead of users
      const userRes = await API.get("/students");

      const userMap = Object.fromEntries(
        userRes.data.map(s => [String(s.id), s.name])
      );

      // 🔥 FIXED mapping
      const lbls = res.data.labels.map(label => {
        const id = label.replace("Student ", "");
        return userMap[id] || label;
      });

      const avgs = res.data.averages;

      setLabels(lbls);
      setAverages(avgs);
      setUsers(userRes.data);

      // 📊 BAR CHART
      setBarData({
        labels: lbls,
        datasets: [
          {
            label: "Average Marks",
            data: avgs,
            backgroundColor: "rgba(75, 192, 192, 0.6)"
          }
        ]
      });

      // 🥧 PIE CHART
      let excellent = 0, good = 0, average = 0, poor = 0;

      avgs.forEach(mark => {
        if (mark > 85) excellent++;
        else if (mark >= 70) good++;
        else if (mark >= 50) average++;
        else poor++;
      });

      setPieData({
        labels: ["Excellent", "Good", "Average", "Needs Improvement"],
        datasets: [
          {
            data: [excellent, good, average, poor],
            backgroundColor: [
              "#4CAF50",
              "#2196F3",
              "#FFC107",
              "#F44336"
            ]
          }
        ]
      });

    } catch (err) {
      console.log(err);
    }
  };

  if (!barData || !pieData) return <p>Loading...</p>;

  const maxIndex = averages.indexOf(Math.max(...averages));
  const minIndex = averages.indexOf(Math.min(...averages));

  const topStudent = labels[maxIndex];
  const lowStudent = labels[minIndex];

  return (
    <div>

      <h2 className="page-title">Performance Analytics 📊</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

        <div className="card" style={{ flex: 1 }}>
          <h3>Average Marks</h3>
          <Bar data={barData} />
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h3>Performance Levels</h3>
          <Pie data={pieData} />
        </div>

      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Insights</h3>

        <p>
          🏆 Top Performer: <b>{topStudent}</b>
        </p>

        <p>
          ⚠️ Needs Improvement: <b>{lowStudent}</b>
        </p>

        <p>
          📊 Class Average:{" "}
          <b>
            {(
              averages.reduce((a, b) => a + b, 0) /
              averages.length
            ).toFixed(1)}
          </b>
        </p>
      </div>

    </div>
  );
};

export default Analytics;