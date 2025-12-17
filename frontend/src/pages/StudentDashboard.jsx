import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentDashboard() {
  const [stats, setStats] = useState({});
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/student/stats")
      .then(res => setStats(res.data));

    axios.get("http://localhost:5000/api/student/assessments")
      .then(res => setAssessments(res.data));
  }, []);

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <div className="w-[240px] bg-[#0F172A] text-white p-6">
        <h2 className="text-[18px] font-semibold">Student</h2>
      </div>

      {/* MAIN */}
      <div className="flex-1 bg-[#F8FAFC] p-6">

        {/* NAVBAR */}
        <div className="h-[64px] bg-white rounded-[8px] flex items-center px-6 mb-6">
          <h1 className="text-[20px] font-semibold">Dashboard</h1>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-[12px] p-4 shadow">
            <p>Total Tests</p>
            <h2>{stats.total}</h2>
          </div>
          <div className="bg-white rounded-[12px] p-4 shadow">
            <p>Pending</p>
            <h2>{stats.pending}</h2>
          </div>
          <div className="bg-white rounded-[12px] p-4 shadow">
            <p>Average</p>
            <h2>{stats.average}%</h2>
          </div>
        </div>

        {/* ASSESSMENTS */}
        <div className="bg-white rounded-[12px] p-6 shadow">
          <h3 className="mb-4 font-semibold">Assessments</h3>

          {assessments.map((a, i) => (
            <div key={i} className="border p-4 mb-3 rounded">
              <p className="font-medium">{a.title}</p>
              <p className="text-sm text-gray-500">
                {a.subject} | {a.type}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
