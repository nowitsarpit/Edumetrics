import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("1234"); // ✅ Prefilled
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!name.trim()) {
      setError("Please enter your username");
      return;
    }

    if (password !== "1234") {
      setError("Invalid password. Use 1234");
      return;
    }

    setError("");
    login(name, role);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden text-white">

      {/* 🌈 Vibrant Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900"></div>

      {/* Glow Effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-indigo-500 opacity-30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

      {/* LEFT SIDE - UNIVERSITY INFO */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 p-20 backdrop-blur-xl border-r border-white/10 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold mb-6 tracking-tight">
            Global Tech University
          </h1>

          <p className="text-slate-200 text-lg leading-relaxed mb-10">
            Empowering innovation through academic excellence.
            Access your analytics dashboard and monitor performance insights.
          </p>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="text-2xl font-semibold text-white">12,000+</p>
              <p className="text-slate-300">Active Students</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">250+</p>
              <p className="text-slate-300">Faculty Members</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">40+</p>
              <p className="text-slate-300">Departments</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">98%</p>
              <p className="text-slate-300">Placement Rate</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE - LOGIN FORM */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-10 shadow-2xl"
        >
          <h2 className="text-3xl font-semibold mb-6 text-center">
            University Portal Login
          </h2>

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition placeholder:text-slate-300"
          />

          {/* Password */}
          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition pr-14"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-300 hover:text-white"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm mb-4 text-center">
              {error}
            </p>
          )}

          {/* Role Selection */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setRole("student")}
              className={`flex-1 py-2 rounded-xl text-sm transition ${
                role === "student"
                  ? "bg-white text-black"
                  : "bg-white/10 border border-white/20 text-white"
              }`}
            >
              Student
            </button>

            <button
              onClick={() => setRole("admin")}
              className={`flex-1 py-2 rounded-xl text-sm transition ${
                role === "admin"
                  ? "bg-white text-black"
                  : "bg-white/10 border border-white/20 text-white"
              }`}
            >
              Admin
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 hover:scale-[1.02] transition-transform duration-200 font-semibold"
          >
            Sign In
          </button>

          <p className="text-xs text-slate-200 mt-6 text-center">
            © 2026 Global Tech University
          </p>
        </motion.div>
      </div>
    </div>
  );
}
