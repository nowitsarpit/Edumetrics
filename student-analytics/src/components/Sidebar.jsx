import { NavLink, useNavigate } from "react-router-dom";
import { Home, BarChart2, User, Shield, LogOut } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="hidden md:flex fixed left-0 top-0 w-72 h-screen bg-[#0f172a] border-r border-slate-800 px-10 py-12">
      <div className="w-full flex flex-col justify-between">

        <div>
          <h1 className="text-xl font-semibold mb-12">
            Student Dashboard
          </h1>

          <nav className="space-y-8 text-slate-400">

            {/* Dashboard */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-4 transition ${
                  isActive ? "text-indigo-400" : "hover:text-white"
                }`
              }
            >
              <Home size={20} />
              Dashboard
            </NavLink>

            {/* Analytics - Admin Only */}
            {user?.role === "admin" && (
              <NavLink
                to="/analytics"
                className={({ isActive }) =>
                  `flex items-center gap-4 transition ${
                    isActive ? "text-indigo-400" : "hover:text-white"
                  }`
                }
              >
                <BarChart2 size={20} />
                Analytics
              </NavLink>
            )}

            {/* Student Profile */}
            {user?.role === "student" && (
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `flex items-center gap-4 transition ${
                    isActive ? "text-indigo-400" : "hover:text-white"
                  }`
                }
              >
                <User size={20} />
                Profile
              </NavLink>
            )}

            {/* Admin Control Panel */}
            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `flex items-center gap-4 transition ${
                    isActive ? "text-indigo-400" : "hover:text-white"
                  }`
                }
              >
                <Shield size={20} />
                Admin Panel
              </NavLink>
            )}

          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 text-slate-400 hover:text-red-400 transition mt-12"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>
    </div>
  );
}
