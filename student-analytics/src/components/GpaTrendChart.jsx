import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  YAxis,
  Legend, // ✅ FIXED: added missing import
} from "recharts";

const semesterTrendData = {
  "Semester 1": [
    { semester: "Sem 1", gpa: 8.2 },
  ],
  "Semester 2": [
    { semester: "Sem 1", gpa: 8.2 },
    { semester: "Sem 2", gpa: 7.8 },
  ],
  "Semester 3": [
    { semester: "Sem 1", gpa: 8.2 },
    { semester: "Sem 2", gpa: 7.8 },
    { semester: "Sem 3", gpa: 8.0 },
  ],
  "Semester 4": [
    { semester: "Sem 1", gpa: 8.2 },
    { semester: "Sem 2", gpa: 7.8 },
    { semester: "Sem 3", gpa: 8.0 },
    { semester: "Sem 4", gpa: 8.0 },
  ],
  "Semester 5": [
    { semester: "Sem 1", gpa: 8.2 },
    { semester: "Sem 2", gpa: 7.8 },
    { semester: "Sem 3", gpa: 8.0 },
    { semester: "Sem 4", gpa: 8.0 },
    { semester: "Sem 5", gpa: 8.6 },
  ],
};

export default function GpaTrendChart({
  selectedSemester,
  compareMode,
  compareSemester,
}) {
  // ✅ Production-safe fallbacks
  const currentData = semesterTrendData[selectedSemester] || [];
  const compareData =
    compareMode && compareSemester
      ? semesterTrendData[compareSemester] || []
      : null;

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-12">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={currentData}
          key={selectedSemester + (compareSemester || "")}
        >
          <CartesianGrid
            stroke="rgba(148,163,184,0.06)"
            vertical={false}
          />

          <XAxis dataKey="semester" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" domain={[7.5, 9.5]} />
          <Tooltip />
          <Legend />

          {/* Current Semester Line */}
          <Line
            type="monotone"
            dataKey="gpa"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 4 }}
            isAnimationActive
            animationDuration={800}
            name={selectedSemester}
          />

          {/* Comparison Line */}
          {compareMode && compareData && (
            <Line
              type="monotone"
              data={compareData}
              dataKey="gpa"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4 }}
              isAnimationActive
              animationDuration={800}
              name={compareSemester}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
