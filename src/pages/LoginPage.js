import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { validateEmail } from "../utils/validation";
import { Link, Navigate } from "react-router-dom";

export default function LoginPage() {
  const { login, user } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" />;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(form.email)) {
      return setError("Invalid email");
    }

    try {
      await login(form);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl mb-4">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          placeholder="Email"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <p className="text-red-500">{error}</p>

        <button className="bg-blue-500 text-white p-2 w-full">
          Login
        </button>
      </form>

      <p className="text-sm mt-3 text-center">
        Don’t have an account?{" "}
        <Link to="/register" className="text-blue-500">
          Register
        </Link>
      </p>
    </div>
  );
}