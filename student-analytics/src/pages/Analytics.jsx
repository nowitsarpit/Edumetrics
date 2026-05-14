import { useMemo, useState } from "react";
import StatsCard from "../components/StatsCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Analytics() {
  const [riskType, setRiskType] = useState("attendance");

  // ================== DEPARTMENT MAP ==================
  const departmentMap = {
    "Computer Science": "CS",
    "Information Technology": "IT",
    "Mechanical": "ME",
    "Electronics": "EC",
    "Civil": "CE",
  };

  const departments = Object.keys(departmentMap);

  // ================== GENERATE 5000 STUDENTS ==================
  const students = useMemo(() => {
    return Array.from({ length: 5000 }, (_, i) => {
      const deptIndex = i % departments.length;
      const deptName = departments[deptIndex];
      const deptCode = departmentMap[deptName];

      const regNumber = String(
        Math.floor(i / departments.length) + 1
      ).padStart(4, "0");

      return {
        regId: `2023${deptCode}${regNumber}`,
        cgpa: parseFloat((6 + Math.random() * 4).toFixed(2)),
        attendance: Math.floor(60 + Math.random() * 40),
        internalMarks: Math.floor(20 + Math.random() * 30),
        dept: deptName,
        deptCode: deptCode,
      };
    });
  }, []);

  // ================== METRICS ==================
  const avgCgpa =
    students.reduce((sum, s) => sum + s.cgpa, 0) /
    students.length;

  const topStudents = [...students]
    .sort((a, b) => b.cgpa - a.cgpa)
    .slice(0, 10);

  // ================== RISK ==================
  const attendanceRisk = students.filter(
    (s) => s.attendance < 75
  );

  const marksRisk = students.filter(
    (s) => s.internalMarks < 25
  );

  const riskStudents =
    riskType === "attendance" ? attendanceRisk : marksRisk;

  // ================== DEPARTMENT STATS ==================
  const deptStats = Object.entries(departmentMap).map(
    ([deptName, deptCode]) => {
      const deptStudents = students.filter(
        (s) => s.dept === deptName
      );

      const avg =
        deptStudents.reduce((sum, s) => sum + s.cgpa, 0) /
        deptStudents.length;

      return {
        name: deptCode, // 🔥 short code used here
        students: deptStudents.length,
        avgCgpa: parseFloat(avg.toFixed(2)),
      };
    }
  );

  return (
    <div className="px-10 py-16 text-white">

      <h1 className="text-4xl font-semibold mb-12">
        Advanced Analytics
      </h1>

      {/* ================= KPI ROW ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        <StatsCard title="Total Students" value={students.length} />
        <StatsCard title="Average CGPA" value={avgCgpa.toFixed(2)} />
        <StatsCard title="Attendance Risk" value={attendanceRisk.length} />
        <StatsCard title="Marks Risk" value={marksRisk.length} />
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

        {/* Department Strength */}
        <div className="bg-[#111827] p-8 rounded-2xl border border-slate-800">
          <h2 className="mb-6 text-lg font-semibold">
            Department Strength
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={deptStats}
              margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
            >
              <CartesianGrid stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="students" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department Avg CGPA */}
        <div className="bg-[#111827] p-8 rounded-2xl border border-slate-800">
          <h2 className="mb-6 text-lg font-semibold">
            Department Average CGPA
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={deptStats}
              margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
            >
              <CartesianGrid stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[6, 10]} />
              <Tooltip />
              <Bar dataKey="avgCgpa" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= TOP STUDENTS ================= */}
      <div className="bg-[#111827] p-10 rounded-2xl border border-slate-800 mb-16">
        <h2 className="text-xl font-semibold mb-8">
          Top 10 Students
        </h2>

        {topStudents.map((student, index) => (
          <div
            key={index}
            className="flex justify-between py-2 text-slate-400"
          >
            <span>{student.regId}</span>
            <span className="text-indigo-400">
              CGPA: {student.cgpa}
            </span>
          </div>
        ))}
      </div>

      {/* ================= RISK PREVIEW ================= */}
      <div className="bg-[#111827] p-10 rounded-2xl border border-slate-800">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold">
            Risk Students Preview
          </h2>

          <select
            value={riskType}
            onChange={(e) => setRiskType(e.target.value)}
            className="bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2 text-sm"
          >
            <option value="attendance">Shortage Attendance</option>
            <option value="marks">Low Internal Marks</option>
          </select>
        </div>

        {riskStudents.slice(0, 30).map((student, index) => (
          <div
            key={index}
            className="grid grid-cols-3 gap-6 py-3 text-slate-400 border-b border-slate-800"
          >
            <span>{student.regId}</span>

            {riskType === "attendance" ? (
              <span>Attendance: {student.attendance}%</span>
            ) : (
              <span>Internal Marks: {student.internalMarks}</span>
            )}

            <span className="text-red-400 font-medium">
              {riskType === "attendance"
                ? "Shortage Attendance"
                : "Low Internal Marks"}
            </span>
          </div>
        ))}

        <p className="text-xs text-slate-500 mt-4">
          Showing first 30 of {riskStudents.length} students
        </p>
      </div>
    </div>
  );
}
