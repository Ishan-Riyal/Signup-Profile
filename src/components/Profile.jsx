import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearAuth } from "./authSlice";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, token } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/signup");
  }, [token, navigate]);

  if (!user) return null;

  const logout = () => {
    dispatch(clearAuth());
    localStorage.removeItem("auth");
    navigate("/signup");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between">
          <h2 className="text-2xl font-semibold">Profile</h2>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={logout}
          >
            Logout
          </button>
        </div>

        <div className="mt-4">
          <p>
            <strong>Name:</strong> {user.fullName}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Age:</strong> {user.age}
          </p>
          <p>
            <strong>Token:</strong> {token}
          </p>
          <p>
            <strong>Joined:</strong> {new Date(user.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
