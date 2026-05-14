import { useState, useEffect, useContext } from "react";
import { fetchSemesterData } from "../api/studentApi";
import { AuthContext } from "../context/AuthContext";

import StatsCard from "../components/StatsCard";
import SkeletonCard from "../components/SkeletonCard";
import GpaTrendChart from "../components/GpaTrendChart";
import PerformanceChart from "../components/PerformanceChart";
import RecentActivity from "../components/RecentActivity";
import AdminDepartmentChart from "../components/AdminDepartmentChart";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  const [semester, setSemester] = useState("Semester 5");
  const [compareMode, setCompareMode] = useState(false);
  const [compareSemester, setCompareSemester] = useState("Semester 4");

  const [selectedDept, setSelectedDept] = useState("All");
  const [search, setSearch] = useState("");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user.role === "student") {
      setLoading(true);
      fetchSemesterData(semester)
        .then((res) => setData(res || {}))
        .catch(() => setData({}))
        .finally(() => setLoading(false));
    }
  }, [semester, user.role]);

  // ===================== GENERATE 5000 B.TECH STUDENTS =====================

  const departmentMap = {
    "Computer Science": "CS",
    "Information Technology": "IT",
    "Mechanical": "ME",
    "Electronics": "EC",
    "Civil": "CE",
  };

  const departments = Object.keys(departmentMap);

  const students = Array.from({ length: 5000 }, (_, i) => {
    const deptIndex = i % departments.length;
    const deptName = departments[deptIndex];
    const deptCode = departmentMap[deptName];

    const regNumber = String(
      Math.floor(i / departments.length) + 1
    ).padStart(4, "0");

    return {
      regId: `2023${deptCode}${regNumber}`,
      cgpa: (6 + Math.random() * 4).toFixed(2),
      dept: deptName,
    };
  });

  const filteredStudents = students
    .filter((student) =>
      selectedDept === "All"
        ? true
        : student.dept === selectedDept
    )
    .filter((student) =>
      student.regId.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="px-6 sm:px-10 md:px-16 2xl:px-24 py-14 md:py-20">

      {/* HEADER */}
      <div className="max-w-6xl flex justify-between flex-col sm:flex-row gap-6">
        <h1 className="text-3xl sm:text-4xl md:text-[42px] font-semibold tracking-tight">
          {user.role === "admin"
            ? "Admin Department Insights"
            : "Student Performance Overview"}
        </h1>

        {user.role === "student" && (
          <div className="flex items-center gap-4">
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="bg-[#111827] border border-slate-700 rounded-xl px-4 py-2 text-sm"
            >
              <option>Semester 1</option>
              <option>Semester 2</option>
              <option>Semester 3</option>
              <option>Semester 4</option>
              <option>Semester 5</option>
            </select>

            <button
              onClick={() => setCompareMode(!compareMode)}
              className={`px-4 py-2 rounded-xl text-sm transition ${
                compareMode
                  ? "bg-indigo-600 text-white"
                  : "bg-[#111827] border border-slate-700 text-slate-400"
              }`}
            >
              Compare
            </button>
          </div>
        )}
      </div>

      {/* ================= STUDENT VIEW ================= */}
      {user.role === "student" && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-8 mt-14 max-w-5xl">
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                <StatsCard title="Semester GPA" value={data?.gpa ?? "-"} />
                <StatsCard title="Cumulative GPA" value={data?.cgpa ?? "-"} />
                <StatsCard title="Attendance" value={data?.attendance ?? "-"} />
                <StatsCard title="Subjects" value={data?.subjects ?? "-"} />
                <StatsCard title="Credits Earned" value={data?.credits ?? "-"} />
              </>
            )}
          </div>

          <div className="mt-20 max-w-5xl grid grid-cols-1 xl:grid-cols-2 gap-10">
            <GpaTrendChart
              selectedSemester={semester}
              compareMode={compareMode}
              compareSemester={compareSemester}
            />
            <PerformanceChart selectedSemester={semester} />
          </div>

          <div className="mt-20 max-w-5xl">
            <RecentActivity />
          </div>
        </>
      )}

      {/* ================= ADMIN VIEW ================= */}
      {user.role === "admin" && (
        <>
          {/* Department Filter */}
          <div className="mt-10 max-w-6xl">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-[#111827] border border-slate-700 rounded-xl px-4 py-2 text-sm"
            >
              <option>All</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Mechanical</option>
              <option>Electronics</option>
              <option>Civil</option>
            </select>
          </div>

          {/* Search */}
          <div className="mt-6 max-w-6xl">
            <input
              type="text"
              placeholder="Search by Registration ID (e.g. 2023IT0001)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2 text-sm"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 mt-14 max-w-6xl">
            <StatsCard
              title="Total B.Tech Students"
              value={students.length}
            />
            <StatsCard
              title="Filtered Students"
              value={filteredStudents.length}
            />
            <StatsCard title="Departments" value={departments.length} />
            <StatsCard title="Batch Year" value="2023" />
          </div>

          {/* Chart */}
          <div className="mt-16 max-w-6xl">
            <AdminDepartmentChart selectedDept={selectedDept} />
          </div>

          {/* Student List */}
          <div className="mt-10 max-w-6xl bg-[#111827] border border-slate-800 rounded-2xl p-8">
            <h2 className="text-lg font-semibold mb-6">
              Registration Number
            </h2>

            {filteredStudents.length === 0 ? (
              <p className="text-slate-400 text-sm">No students found.</p>
            ) : (
              filteredStudents.slice(0, 50).map((student, index) => (
                <div
                  key={index}
                  className="flex justify-between text-sm text-slate-400 py-2"
                >
                  <span>{student.regId}</span>
                  <span className="text-indigo-400 font-medium">
                    CGPA: {student.cgpa}
                  </span>
                </div>
              ))
            )}

            <p className="text-xs text-slate-500 mt-4">
              Showing first 50 of {filteredStudents.length} students
            </p>
          </div>
        </>
      )}
    </div>
  );
}
