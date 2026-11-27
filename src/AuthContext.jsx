import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on page load
  useEffect(() => {
    if (!localStorage.getItem("token")) return setLoading(false);
    api("/me")
      .then((d) => setUser(d.user))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  const authenticate = async (path, body) => {
    const data = await api(path, { method: "POST", body });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  const login = (body) => authenticate("/login", body);
  const register = (body) => authenticate("/register", body);
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  const updateName = async (name) => {
    const data = await api("/profile", { method: "PUT", body: { name } });
    setUser(data.user);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}
