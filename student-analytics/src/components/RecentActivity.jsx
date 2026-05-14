const activities = [
  { subject: "Object Oriented Programming", type: "Midterm Exam", score: "85/100", date: "12 March 2025" },
  { subject: "Data Structures", type: "Assignment", score: "18/20", date: "08 Apr 2025" },
  { subject: "Operating Systems", type: "Lab Test", score: "23/25", date: "02 Apr 2025" },
  { subject: "Database Management Systems", type: "Project Review", score: "A Grade", date: "28 Mar 2025" },
];

export default function RecentActivity() {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl px-12 py-14">
      <div className="mb-12">
        <h3 className="text-2xl font-semibold tracking-tight">
          Recent Academic Activity
        </h3>
        <p className="text-slate-400 mt-2 text-sm">
          Latest evaluations and performance updates
        </p>
      </div>

      <div className="overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 text-sm border-b border-slate-800">
              <th className="pb-4">Subject</th>
              <th className="pb-4">Type</th>
              <th className="pb-4">Score</th>
              <th className="pb-4">Date</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((item, index) => (
              <tr
                key={index}
                className="border-b border-slate-800 hover:bg-slate-900 transition"
              >
                <td className="py-6 font-medium">{item.subject}</td>
                <td className="py-6 text-slate-400">{item.type}</td>
                <td className="py-6 text-indigo-400 font-medium">
                  {item.score}
                </td>
                <td className="py-6 text-slate-400">{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
