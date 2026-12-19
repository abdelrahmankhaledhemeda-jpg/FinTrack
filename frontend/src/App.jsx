import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets";
import SavingsGoals from "./pages/SavingsGoals";
import Bills from "./pages/Bills";
import Categories from "./pages/Categories";
import { useState, useEffect } from "react"; 
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { apiRequest } from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      apiRequest("/auth/me")
        .then((data) => setUser(data.user))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  function handleAuth(token, userData) {
    localStorage.setItem("token", token);
    setUser(userData);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
  }
if (loading) return <p>Loading...</p>;
  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/register" element={<Register onAuth={handleAuth} />} />
        <Route path="/login" element={<Login onAuth={handleAuth} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />
        <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user}>
                <Dashboard user={user} />
              </ProtectedRoute>
            }
          />
          <Route path="/transactions" element={<ProtectedRoute user={user}><Transactions /></ProtectedRoute>} />
          <Route path="/budgets" element={<ProtectedRoute user={user}><Budgets /></ProtectedRoute>} />
          <Route path="/savings-goals" element={<ProtectedRoute user={user}><SavingsGoals /></ProtectedRoute>} />
          <Route path="/bills" element={<ProtectedRoute user={user}><Bills /></ProtectedRoute>} />
          <Route path="/categories" element={<ProtectedRoute user={user}><Categories /></ProtectedRoute>} />
        </Routes>
      
    </BrowserRouter>
  );
}
