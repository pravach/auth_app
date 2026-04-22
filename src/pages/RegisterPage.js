import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  validateEmail,
  validateFullName,
  validatePassword,
  validateUsername,
} from "../utils/validation";
import { Link, Navigate } from "react-router-dom";

export default function RegisterPage() {
  const { register, user } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    fullName: "",
  });

  const [errors, setErrors] = useState({});

  if (user) return <Navigate to="/dashboard" />;

  const validate = () => {
    let err = {};

    if (!validateUsername(form.username)) err.username = "3-20 chars";
    if (!validateEmail(form.email)) err.email = "Invalid email";
    if (!validatePassword(form.password)) err.password = "Min 6 chars";
    if (!validateFullName(form.fullName)) err.fullName = "Min 2 chars";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await register(form);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Register</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="Username"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <p className="text-red-500">{errors.username}</p>

        <input placeholder="Email"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <p className="text-red-500">{errors.email}</p>

        <input type="password" placeholder="Password"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <p className="text-red-500">{errors.password}</p>

        <input placeholder="Full Name"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <p className="text-red-500">{errors.fullName}</p>

        <button className="bg-green-500 text-white p-2 w-full">
          Register
        </button>
      </form>

      <p className="text-sm mt-3 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500">
          Login
        </Link>
      </p>
    </div>
  );
}