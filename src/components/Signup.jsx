import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "./authSlice";

function generateToken() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export default function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (auth && auth.token) navigate("/profile");
  }, [auth, navigate]);

  const validate = () => {
    if (!fullName) return "Full name is required.";
    if (!email) return "Email is required.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Enter valid email.";
    if (!password) return "Password required.";
    if (password.length < 6) return "Min 6 chars password.";
    if (password !== confirmPassword) return "Passwords don't match";
    if (!age || age <= 0) return "Enter valid age";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const v = validate();
    if (v) return setError(v);

    const user = {
      fullName,
      email,
      age: Number(age),
      createdAt: new Date().toISOString(),
    };

    const token = generateToken();
    const payload = { user, token };

    localStorage.setItem("auth", JSON.stringify(payload));
    dispatch(setAuth(payload));

    setSuccess("Signup successful! Redirecting...");
    setTimeout(() => navigate("/profile"), 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign up</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="w-full p-2 mb-3 border rounded"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            className="w-full p-2 mb-3 border rounded"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />

          <input
            className="w-full p-2 mb-3 border rounded"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />

          <input
            className="w-full p-2 mb-3 border rounded"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            type="password"
          />

          <input
            className="w-full p-2 mb-3 border rounded"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            type="number"
          />

          {error && <div className="text-red-600 mb-2">{error}</div>}
          {success && <div className="text-green-600 mb-2">{success}</div>}

          <button className="w-full py-2 bg-indigo-600 text-white rounded-lg">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
