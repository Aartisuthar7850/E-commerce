import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [error, setError] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const Handle = (e) => {
    e.preventDefault();

    let arr = [];

    if (form.name === "") arr.push("name is required");
    if (form.email === "") arr.push("email is required");
    if (form.password === "") arr.push("password is required");

    setError(arr);

    if (arr.length === 0) {
      localStorage.setItem("signup", JSON.stringify(form));

      alert("Signup Successful");

      navigate("/login");

      setForm({
        name: "",
        email: "",
        password: "",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-purple-950 px-4">
      
      {/* Glassmorphism Card */}
      <form
        onSubmit={Handle}
        className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8"
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-gray-300 mt-2">
            Join us and start your journey ✨
          </p>
        </div>

        {/* Name */}
        <div className="mb-5">
          <label className="block text-sm text-gray-200 mb-2">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className={`w-full p-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300
            ${
              error.includes("name is required")
                ? "border-red-500"
                : "border-white/20"
            }`}
          />

          {error.includes("name is required") && (
            <p className="text-red-400 text-sm mt-1">
              Name is required
            </p>
          )}
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm text-gray-200 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className={`w-full p-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300
            ${
              error.includes("email is required")
                ? "border-red-500"
                : "border-white/20"
            }`}
          />

          {error.includes("email is required") && (
            <p className="text-red-400 text-sm mt-1">
              Email is required
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm text-gray-200 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className={`w-full p-3 rounded-xl bg-white/10 border text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300
            ${
              error.includes("password is required")
                ? "border-red-500"
                : "border-white/20"
            }`}
          />

          {error.includes("password is required") && (
            <p className="text-red-400 text-sm mt-1">
              Password is required
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl .bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold text-lg hover:scale-105 hover:shadow-pink-500/30 shadow-lg transition-all duration-300"
        >
          Create Account
        </button>

        {/* Bottom Text */}
        <p className="text-center text-gray-300 mt-6 text-sm">
          Already have an account?{" "}
          <div
            onClick={() => navigate("/login")}
            className="text-pink-400 hover:text-pink-500 cursor-pointer font-medium"
          >
            Login
          </div>
        </p>
      </form>
    </div>
  );
};

export default Signup;