import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function Guard({ children, guestOnly }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="splash"><span className="spinner" /></div>;
  if (guestOnly) return user ? <Navigate to="/dashboard" replace /> : children;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Guard guestOnly><Login /></Guard>} />
      <Route path="/register" element={<Guard guestOnly><Register /></Guard>} />
      <Route path="/dashboard" element={<Guard><Dashboard /></Guard>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
