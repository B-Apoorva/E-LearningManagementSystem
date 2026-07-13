import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { RoleContext } from "../../context/RoleContext";

function Navbar() {
  const { role, setRole } = useContext(RoleContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    setRole("");
    navigate("/");
  };

  return (
    <div className="w-full">
      <div
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
        text-white px-6 py-3 flex justify-between items-center shadow-md"
      >
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">📘 eLMS</h1>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Role Badge */}
          <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">
            {role ? role.toUpperCase() : "USER"}
          </span>

          {/* Logout */}
          <button
            onClick={logout}
            className="bg-white text-purple-600 px-4 py-1 rounded-lg font-medium hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 shadow-sm p-4 flex justify-between items-center">
        <h2
          className="text-2xl md:text-3xl font-extrabold italic
          bg-gradient-to-r from-violet-800 via-purple-700 to-fuchsia-700
          bg-clip-text text-transparent"
        >
          Welcome to EduPrime
        </h2>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
            {role ? role.charAt(0).toUpperCase() : "U"}
          </div>

          <span className="font-medium text-gray-700">
            {role ? role.toUpperCase() : "User"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
