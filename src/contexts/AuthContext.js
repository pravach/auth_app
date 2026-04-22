import { createContext, useContext, useEffect, useState } from "react";
import {
  loginUser,
  registerUser,
  getUserById,
  checkUsernameExists,
} from "../services/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async ({ email, password }) => {
    setIsLoading(true);

    const users = await loginUser(email);

    if (users.length === 0) {
      setIsLoading(false);
      throw new Error("User not found");
    }

    const found = users[0];

    if (found.password !== password) {
      setIsLoading(false);
      throw new Error("Invalid password");
    }

    localStorage.setItem("userId", found.id);
    setUser(found);
    setIsLoading(false);
  };

  const register = async (data) => {
    setIsLoading(true);

    const exists = await checkUsernameExists(data.username);
    if (exists.length > 0) {
      setIsLoading(false);
      throw new Error("Username already exists");
    }

    const newUser = {
      ...data,
      avatar: `https://i.pravatar.cc/150?u=${data.email}`,
      createdAt: new Date().toISOString(),
    };

    const res = await registerUser(newUser);

    localStorage.setItem("userId", res.id);
    setUser(res);
    setIsLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  const isAuthenticated = () => !!user;

  const fetchCurrentUser = async () => {
    const id = localStorage.getItem("userId");
    if (!id) return;

    try {
      const res = await getUserById(id);
      setUser(res);
    } catch {
      logout();
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername: checkUsernameExists,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);