import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
  });

  const handleSubmit = async () => {
    try {
      if (isRegister) {
        // REGISTER (including role)
        await axios.post("http://localhost:8080/api/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        });

        alert("Registration successful Please login");
        setIsRegister(false);
      } else {
        // LOGIN (role not sent), sends email, password to backend
        const res = await axios.post("http://localhost:8080/api/auth/login", {
          email: form.email,
          password: form.password,
        });

        const user = res.data;

        localStorage.setItem("role", user.role.toLowerCase()); //saves role and userId, so that protectedroute can check them
        localStorage.setItem("userId", user.id);
        localStorage.setItem("name", user.name);

        // Redirect based on role
        if (user.role === "ADMIN") navigate("/admin");
        else if (user.role === "MENTOR") navigate("/mentor");
        else if (user.role === "STUDENT") navigate("/student");
      }
    } catch (err) {
      console.error("ERROR:", err); //ctaches 401/400 from springboot when login fails

      if (err.response && err.response.data) {
        if (typeof err.response.data === "string") {
          alert(err.response.data);
        } else {
          alert(err.response.data.message || "Operation failed");
        }
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/login-bg.jpg')] bg-cover bg-center" />
      {/*<div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-transparent backdrop-blur-sm" /> */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-950 via-blue-950  to-transparent backdrop-blur-sm" />

      {/* Card */}
      <div
        className="relative z-10 w-full max-w-md p-8 rounded-2xl
      bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
      >
        <h2
          className="text-3xl font-bold text-center mb-6 
      bg-gradient-to-r from-indigo-400 to-pink-500 text-transparent bg-clip-text"
        >
          {isRegister ? "Create Account" : "EDUPRIME"}
        </h2>

        {isRegister && (
          <input
            placeholder="Name"
            className="w-full mb-4 h-11 px-4 rounded-xl bg-white/10 border border-white/20 
          text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}

        <input
          placeholder="Email"
          className="w-full mb-4 h-11 px-4 rounded-xl bg-white/10 border border-white/20 
        text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 h-11 px-4 rounded-xl bg-white/10 border border-white/20 
        text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {isRegister && (
          <select
            className="w-full mb-4 h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="STUDENT">Student</option>
            <option value="MENTOR">Mentor</option>
            <option value="ADMIN">Admin</option>
          </select>
        )}

        <button
          onClick={handleSubmit}
          className="w-full h-11 rounded-xl text-white font-semibold
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        hover:scale-105 transition-all shadow-xl"
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <p
          className="mt-4 text-center text-indigo-400 cursor-pointer"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "Login instead" : "Create account"}
        </p>
      </div>
    </div>
  );
}
export default Login;
