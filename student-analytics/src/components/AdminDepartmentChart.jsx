import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const departmentData = [
  { name: "Computer Science", gpa: 8.72 },
  { name: "Electronics", gpa: 8.31 },
  { name: "Mechanical", gpa: 7.94 },
  { name: "Civil", gpa: 7.58 },
  { name: "IT", gpa: 8.45 },
];

export default function AdminDepartmentChart({ selectedDept }) {
  const filteredData =
    selectedDept === "All"
      ? departmentData
      : departmentData.filter((d) => d.name === selectedDept);

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-10">
      <h2 className="text-xl font-semibold mb-8">
        Department GPA Comparison
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={filteredData}>
          <CartesianGrid stroke="rgba(148,163,184,0.06)" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis domain={[7, 9]} stroke="#94a3b8" />
          <Tooltip />
          <Bar
            dataKey="gpa"
            fill="#6366f1"
            radius={[6, 6, 0, 0]}
            isAnimationActive
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
