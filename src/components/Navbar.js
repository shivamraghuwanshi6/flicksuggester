import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar({ user, onLogout }) {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", s);
    return () => window.removeEventListener("scroll", s);
  }, []);

  const links = [
  { label: "Home",      path: "/home" },
  { label: "Movies",    path: "/movies" },
  { label: "Series",    path: "/series" },
  { label: "Watchlist", path: "/watchlist" },
  { label: "⚙ Admin",  path: "/admin" },  // ADD THIS
];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 64,
        background: scrolled ? "rgba(10,10,15,0.97)" : "linear-gradient(to bottom,rgba(10,10,15,0.9),transparent)",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(124,58,237,0.2)" : "none",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px",
        transition: "all 0.3s",
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/home")}
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 28, letterSpacing: 4,
          background: "linear-gradient(135deg, #a855f7, #7c3aed)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          cursor: "pointer",
        }}
      >
        FlickSuggester
      </motion.div>

      {/* Links */}
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        {links.map(link => (
          <motion.button
            key={link.path}
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate(link.path)}
            style={{
              background: location.pathname === link.path ? "rgba(124,58,237,0.2)" : "none",
              border: "none",
              color: location.pathname === link.path ? "#a855f7" : "rgba(255,255,255,0.7)",
              fontFamily: "'Outfit', sans-serif",
              fontSize: 14, fontWeight: 500,
              padding: "8px 16px", borderRadius: 8,
              cursor: "pointer", transition: "all 0.2s",
            }}
          >
            {link.label}
          </motion.button>
        ))}
      </div>

      {/* Auth */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {user ? (
          <>
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/profile")}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                cursor: "pointer",
                background: "rgba(124,58,237,0.15)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 20, padding: "6px 14px",
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color: "#fff",
              }}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ color: "#fff", fontSize: 13, fontFamily: "'Outfit',sans-serif" }}>
                {user.name}
              </span>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={onLogout}
              style={{
                background: "rgba(239,68,68,0.15)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#ef4444", fontFamily: "'Outfit',sans-serif",
                fontSize: 13, padding: "6px 14px",
                borderRadius: 8, cursor: "pointer",
              }}
            >
              Logout
            </motion.button>
          </>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/auth")}
            style={{
              background: "linear-gradient(135deg,#7c3aed,#a855f7)",
              border: "none", color: "#fff",
              fontFamily: "'Outfit',sans-serif",
              fontSize: 14, fontWeight: 600,
              padding: "8px 20px", borderRadius: 8, cursor: "pointer",
            }}
          >
            Sign In
          </motion.button>
        )}
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');`}</style>
    </motion.nav>
  );
}