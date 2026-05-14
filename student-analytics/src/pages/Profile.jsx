import { useContext, useMemo } from "react";
import { AuthContext } from "../context/AuthContext";
import StatsCard from "../components/StatsCard";

export default function Profile() {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  const departmentCode = "CS"; // You can later make dynamic

  const regId = useMemo(() => {
    const nameValue = user.name
      .split("")
      .reduce((sum, char) => sum + char.charCodeAt(0), 0);

    const uniqueNumber = String(nameValue % 1000).padStart(4, "0");
    return `2023${departmentCode}${uniqueNumber}`;
  }, [user]);

  // Simulated academic data
  const cgpa = (7 + Math.random() * 2).toFixed(2);
  const attendance = Math.floor(75 + Math.random() * 25);
  const internalMarks = Math.floor(25 + Math.random() * 25);

  return (
    <div className="text-white">

      <h1 className="text-3xl md:text-4xl font-semibold mb-12">
        Student Profile
      </h1>

      {/* Profile Info Card */}
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-10 mb-16 max-w-5xl">
        <div className="grid grid-cols-2 gap-10 text-slate-400">

          <div>
            <p className="text-sm mb-2">Full Name</p>
            <p className="text-lg text-white font-medium">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Registration Number</p>
            <p className="text-lg text-indigo-400 font-medium">
              {regId}
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Department</p>
            <p className="text-lg text-white font-medium">
              Computer Science
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Batch</p>
            <p className="text-lg text-white font-medium">
              2023 – 2027
            </p>
          </div>

        </div>
      </div>

      {/* Academic Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatsCard title="Current CGPA" value={cgpa} />
        <StatsCard title="Attendance" value={`${attendance}%`} />
        <StatsCard title="Internal Marks" value={internalMarks} />
      </div>

    </div>
  );
}
