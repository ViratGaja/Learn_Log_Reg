import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthForms from "./components/AuthForms/AuthForms";
import Dashboard from "./components/Dashboard";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function handleLoginSuccess(user) {
    localStorage.setItem("user", JSON.stringify(user));
    setLoggedInUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setLoggedInUser(null);
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route: go to /dashboard if logged in, else /login */}
        <Route
          path="/"
          element={
            <Navigate to={loggedInUser ? "/dashboard" : "/login"} replace />
          }
        />

        {/* Login / Register route */}
        <Route
          path="/login"
          element={
            loggedInUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <AuthForms onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        {/* Protected Dashboard route */}
        <Route
          path="/dashboard"
          element={
            loggedInUser ? (
              <Dashboard user={loggedInUser} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Any unknown URL falls back safely */}
        <Route
          path="*"
          element={
            <Navigate to={loggedInUser ? "/dashboard" : "/login"} replace />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;