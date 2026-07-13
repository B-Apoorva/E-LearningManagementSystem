import { useNavigate } from "react-router-dom";

function DashboardLayout({ children }) {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-full min-h-screen relative overflow-hidden">
      {/* 🔥 Background Layer */}
      <div
        className="absolute inset-0
  bg-gradient-to-br to-gray-400"
      />

      <div className="absolute inset-0 backdrop-blur-[6px]" />

      {/* NAVBAR */}
      <header className="relative z-10">
        <div
          className="w-full px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 
        bg-white/10 backdrop-blur-xl border-b border-white/10 shadow-lg"
        >
          <h1
            className="text-2xl font-bold tracking-wide 
          bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent"
          >
            eLMS Dashboard
          </h1>

          <div className="flex items-center gap-5 text-sm">
            <span className="text-white/80">ID: {userId}</span>

            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs tracking-wide">
              {role}
            </span>

            <button
              onClick={handleLogout}
              className="px-5 py-2 rounded-xl text-white font-medium
              bg-gradient-to-r from-red-500 via-pink-500 to-red-600
              hover:scale-105 transition-all shadow-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6">
        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
}
export default DashboardLayout;
