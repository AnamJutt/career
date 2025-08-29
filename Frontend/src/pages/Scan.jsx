import React from "react";
import { Link, useNavigate} from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Scan = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload

    const data = { email, password };
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", data);

      // ✅ Save user and token in localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user)); // assuming res.data.user exists
      localStorage.setItem("token", res.data.token);

      setEmail("");
      setPassword("");
      setMessage(null);

      // Navigate to upload page after successful login
      navigate("/upload");
    } catch (err) {
      const mess = err.response?.data?.message || "Something went wrong";
      setMessage(mess);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Sign in to your account
        </h2>

        {/* Sign in form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e)=>setEmail(e.target.value)}
              autoComplete="off"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password *</label>
            <input
              type="password"
              value={password}
              placeholder="Enter your password"
              onChange={(e)=>setPassword(e.target.value)}
              autoComplete="new-password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="text-right">
            <a href="#" className="text-sm text-blue-600 hover:underline text-center">
              Forgot password?
            </a>
          </div>
            <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Sign In
          </button>
          <h1 className="text-red-500 font-bold text-center py-2">{message}</h1>
          
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Not registered?{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
};

export default Scan;