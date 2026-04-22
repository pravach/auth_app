import { useAuth } from "../contexts/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="p-6 text-center">
      <img
  src={user?.avatar}
  alt="User Avatar"
  className="w-24 h-24 rounded-full mx-auto"
/>
      <h2 className="text-xl mt-3">{user?.fullName}</h2>
      <p>{user?.email}</p>

      <button
        onClick={logout}
        className="mt-4 bg-red-500 text-white p-2"
      >
        Logout
      </button>
    </div>
  );
}