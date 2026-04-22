import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  if (user) return <Navigate to="/dashboard" />;

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Welcome 👋</h1>

      <p className="mb-6 text-gray-600">
        Login or create an account
      </p>

      <div className="flex gap-4">
        <Link to="/login" className="bg-blue-500 text-white px-6 py-2 rounded">
          Login
        </Link>

        <Link to="/register" className="bg-green-500 text-white px-6 py-2 rounded">
          Register
        </Link>
      </div>
    </div>
  );
}