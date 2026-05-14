import { useContext, useMemo } from "react";
import { AuthContext } from "../context/AuthContext";
import StatsCard from "../components/StatsCard";

export default function AdminControlPanel() {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  // Simulated System Data
  const totalStudents = 5000;
  const departments = 5;
  const totalFaculty = 250;

  const systemHealth = useMemo(() => {
    return Math.floor(85 + Math.random() * 10); // 85–95%
  }, []);

  const riskRatio = useMemo(() => {
    return Math.floor(10 + Math.random() * 10); // 10–20%
  }, []);

  return (
    <div className="text-white">

      {/* HEADER */}
      <h1 className="text-3xl md:text-4xl font-semibold mb-12">
        Admin Control Panel
      </h1>

      {/* ADMIN PROFILE CARD */}
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-10 mb-16 max-w-5xl">
        <div className="grid grid-cols-2 gap-10 text-slate-400">

          <div>
            <p className="text-sm mb-2">Administrator</p>
            <p className="text-lg text-white font-medium">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Role</p>
            <p className="text-lg text-indigo-400 font-medium">
              System Administrator
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Access Level</p>
            <p className="text-lg text-white font-medium">
              Full Academic Access
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">Last Login</p>
            <p className="text-lg text-white font-medium">
              {new Date().toLocaleString()}
            </p>
          </div>

        </div>
      </div>

      {/* SYSTEM KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        <StatsCard title="Total Students" value={totalStudents} />
        <StatsCard title="Departments" value={departments} />
        <StatsCard title="Faculty Members" value={totalFaculty} />
        <StatsCard title="System Health" value={`${systemHealth}%`} />
      </div>

      {/* RISK & ACADEMIC STATUS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <StatsCard title="Academic Risk Ratio" value={`${riskRatio}%`} />
        <StatsCard title="Active Users" value="5,120" />
        <StatsCard title="Pending Approvals" value="14" />
      </div>

      {/* ADMIN ACTION CENTER */}
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-10 max-w-5xl">
        <h2 className="text-xl font-semibold mb-8">
          Administrative Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <button className="bg-indigo-600 hover:bg-indigo-500 transition py-3 rounded-xl">
            Generate Academic Report
          </button>

          <button className="bg-emerald-600 hover:bg-emerald-500 transition py-3 rounded-xl">
            Export Student Database
          </button>

          <button className="bg-amber-500 hover:bg-amber-400 transition py-3 rounded-xl">
            Review Risk Students
          </button>

          <button className="bg-red-500 hover:bg-red-400 transition py-3 rounded-xl">
            Manage Departments
          </button>

        </div>
      </div>

    </div>
  );
}
