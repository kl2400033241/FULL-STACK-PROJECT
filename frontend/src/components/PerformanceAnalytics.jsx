import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import API from "../services/api";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

const PerformanceAnalytics = () => {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/analytics");

    setData({
      labels: res.data.labels,
      datasets: [
        {
          label: "Average Marks",
          data: res.data.averages
        }
      ]
    });
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div className="card">
      <h3>Performance Analytics</h3>
      <Bar data={data} />
    </div>
  );
};

export default PerformanceAnalytics;