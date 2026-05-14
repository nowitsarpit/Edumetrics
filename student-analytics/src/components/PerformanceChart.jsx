import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  YAxis,
} from "recharts";

const semesterPerformanceData = {
  "Semester 1": [
    { subject: "Math", score: 78 },
    { subject: "Physics", score: 82 },
    { subject: "C Programming", score: 90 },
  ],
  "Semester 2": [
    { subject: "Chemistry", score: 85 },
    { subject: "BEEE", score: 88 },
    { subject: "Math II", score: 81 },
  ],
  "Semester 3": [
    { subject: "OOP", score: 84 },
    { subject: "DSA", score: 86 },
    { subject: "NAC", score: 80 },
  ],
  "Semester 4": [
    { subject: "OS", score: 91 },
    { subject: "DBMS", score: 89 },
    { subject: "COA", score: 87 },
  ],
  "Semester 5": [
    { subject: "ML", score: 91 },
    { subject: "CNS", score: 92 },
    { subject: "TOC", score: 87 },
  ],
};

export default function PerformanceChart({ selectedSemester }) {
  // SAFE fallback to prevent production crash
  const data = semesterPerformanceData[selectedSemester] || [];

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-12">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart key={selectedSemester} data={data}>
          <CartesianGrid
            stroke="rgba(148,163,184,0.06)"
            vertical={false}
          />

          <XAxis
            dataKey="subject"
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            stroke="#94a3b8"
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "none",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "#cbd5e1" }}
          />

          <Bar
            dataKey="score"
            fill="#6366f1"
            radius={[6, 6, 0, 0]}
            isAnimationActive={true}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
