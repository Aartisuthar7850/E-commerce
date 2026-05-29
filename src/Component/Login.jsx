import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [error, setError] = useState([]);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const Handle = (e) => {
    e.preventDefault();

    let arr = [];

    if (form.email === "") arr.push("email is required");
    if (form.password === "") arr.push("password is required");

    setError(arr);

    if (arr.length === 0) {
      const res = JSON.parse(localStorage.getItem("signup"));

      if (!res) {
        alert("No user found");
        return;
      }

      if (form.email !== res.email)
        return alert("Email is incorrect");

      if (form.password !== res.password)
        return alert("Password is incorrect");

      alert("Login Success");
      navigate("/home");

      setForm({
        name: "",
        email: "",
        password: "",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4">
      
      {/* Glass Card */}
      <form
        onSubmit={Handle}
        className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8"
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            Welcome Back
          </h1>
          <p className="text-gray-300 mt-2">
            Login to continue your journey 🚀
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="text-gray-200 text-sm mb-2 block">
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
        <div className="mb-3">
          <label className="text-gray-200 text-sm mb-2 block">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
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

        {/* Forgot Password */}
        <div className="flex justify-end mb-6">
          <p
            onClick={() => navigate("/otp")}
            className="text-sm text-pink-300 hover:text-pink-400 cursor-pointer transition"
          >
            Forgot Password?
          </p>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl .bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold text-lg hover:scale-105 hover:shadow-pink-500/30 shadow-lg transition-all duration-300"
        >
          Login
        </button>

        {/* Bottom Text */}
        <p className="text-center text-gray-300 mt-6 text-sm">
          Dont have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-pink-400 hover:text-pink-500 cursor-pointer font-medium"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;