import Admin from "./pages/Admin";
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Series from "./pages/Series";
import Watchlist from "./pages/Watchlist";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import MovieDetail from "./pages/MovieDetail";

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch { return null; }
  });
  const [entered, setEntered] = useState(false);

  const handleLogin = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          entered ? <Navigate to="/home" /> : <Landing onEnter={() => setEntered(true)} />
        } />
        <Route path="/home"      element={<Home user={user} onLogout={handleLogout} />} />
        <Route path="/movies"    element={<Movies user={user} onLogout={handleLogout} />} />
        <Route path="/series"    element={<Series user={user} onLogout={handleLogout} />} />
        <Route path="/watchlist" element={<Watchlist user={user} onLogout={handleLogout} />} />
        <Route path="/movie/:id" element={<MovieDetail user={user} onLogout={handleLogout} />} />
        <Route path="/auth"      element={<Auth onLogin={handleLogin} />} />
        <Route path="/profile"   element={<Profile user={user} onLogout={handleLogout} />} />
        <Route path="/admin" element={<Admin user={user} onLogout={handleLogout} />} />
      </Routes>
    </BrowserRouter>
  );
}