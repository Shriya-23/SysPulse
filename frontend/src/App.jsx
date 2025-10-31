import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const cardColors = {
  CPU: "bg-blue-500",
  Memory: "bg-green-500",
  Disk: "bg-yellow-500",
  Network: "bg-purple-500",
};

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function App() {
  const [stats, setStats] = useState({
    cpu: 0,
    memory: 0,
    disk: 0,
    network_sent: 0,
    network_recv: 0,
  });

  const [history, setHistory] = useState([]);

  // Fetch live stats from backend
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/stats/live");
      setStats(res.data);
      setHistory((prev) => [...prev.slice(-9), res.data]); // Keep last 10 records
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 3000); // refresh every 3s
    return () => clearInterval(interval);
  }, []);

  const pieData = [
    { name: "CPU", value: stats.cpu },
    { name: "Memory", value: stats.memory },
    { name: "Disk", value: stats.disk },
    { name: "Network", value: stats.network_sent + stats.network_recv },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">SysPulse Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Object.keys(cardColors).map((key) => (
          <div
            key={key}
            className={`p-6 rounded-2xl shadow-lg text-white ${cardColors[key]} hover:scale-105 transition-transform`}
          >
            <h2 className="text-xl font-semibold">{key} Usage</h2>
            <p className="text-4xl font-bold mt-4">
              {key === "CPU"
                ? stats.cpu
                : key === "Memory"
                ? stats.memory
                : key === "Disk"
                ? stats.disk
                : stats.network_sent + stats.network_recv}
              %
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart for CPU/Memory */}
        <div className="p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">CPU & Memory Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={history}>
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="cpu" stroke="#1D4ED8" />
              <Line type="monotone" dataKey="memory" stroke="#10B981" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="p-6 bg-white rounded-2xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Resource Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
