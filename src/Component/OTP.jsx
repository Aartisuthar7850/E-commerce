import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Otp = () => {
  const details = JSON.parse(localStorage.getItem("signup"));

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newOtp, setnewOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const sendOtp = () => {
    if (email === details.email) {
      const randomOtp = Math.floor(
        100000 + Math.random() * 900000
      ).toString();

      setnewOtp(randomOtp);

      localStorage.setItem("otp", randomOtp);

      alert(`OTP Sent: ${randomOtp}`);
    } else {
      alert("Email does not match");
    }
  };

  const resetPassword = () => {
    const storedOtp = localStorage.getItem("otp");

    if (otp === storedOtp) {
      const updatedUser = {
        ...details,
        password: newPassword,
      };

      localStorage.setItem(
        "signup",
        JSON.stringify(updatedUser)
      );

      alert("Password Changed Successfully");

      navigate("/login");
    } else {
      alert("Wrong OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-purple-950 px-4">
      
      {/* Glass Card */}
      <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8">
        
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Reset Password
          </h1>

          <p className="text-gray-300 mt-2">
            Secure your account with OTP 🔐
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm text-gray-200 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
          />
        </div>

        {/* Send OTP Button */}
        <button
          onClick={sendOtp}
          className="w-full mb-5 py-3 rounded-xl .bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Send OTP
        </button>

        {/* OTP */}
        <div className="mb-5">
          <label className="block text-sm text-gray-200 mb-2">
            OTP
          </label>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
          />
        </div>

        {/* New Password */}
        <div className="mb-6">
          <label className="block text-sm text-gray-200 mb-2">
            New Password
          </label>

          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
          />
        </div>

        {/* Reset Button */}
        <button
          onClick={resetPassword}
          className="w-full py-3 rounded-xl .bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Reset Password
        </button>

        {/* Back to Login */}
        <p className="text-center text-gray-300 mt-6 text-sm">
          Remember password?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-pink-400 hover:text-pink-500 cursor-pointer font-medium"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Otp;