import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import AdminControlPanel from "./pages/AdminControlPanel";
import Login from "./pages/Login";

function Layout() {
  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-100">
      <Sidebar />
      <div className="flex-1 md:ml-72 px-6 sm:px-10 md:px-16 2xl:px-24 py-14 md:py-20">
        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/analytics"
            element={
              <RoleProtectedRoute allowedRole="admin">
                <Analytics />
              </RoleProtectedRoute>
            }
          />

          {/* Student Profile */}
          <Route
            path="/profile"
            element={
              <RoleProtectedRoute allowedRole="student">
                <Profile />
              </RoleProtectedRoute>
            }
          />

          {/* Admin Control Panel */}
          <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowedRole="admin">
                <AdminControlPanel />
              </RoleProtectedRoute>
            }
          />

        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
