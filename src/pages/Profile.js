import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getWatchlist, removeWatchlist } from "../api";

export default function Profile({ user, onLogout }) {
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/auth"); return; }
    fetchWatchlist();
  }, [user]);

  const fetchWatchlist = async () => {
    try {
      const res = await getWatchlist();
      setWatchlist(res.data);
    } catch (e) {}
    finally { setLoading(false); }
  };

  const handleRemove = async (movie_id) => {
    try {
      await removeWatchlist(movie_id);
      setWatchlist(prev => prev.filter(m => m.id !== movie_id));
    } catch (e) {}
  };

  if (!user) return null;

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Outfit',sans-serif" }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ padding: "100px 48px 60px" }}>
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: "linear-gradient(135deg, #12121a, #1a1a2e)",
            border: "1px solid rgba(124,58,237,0.2)",
            borderRadius: 16, padding: 32,
            display: "flex", gap: 24, alignItems: "center",
            marginBottom: 40, flexWrap: "wrap",
          }}
        >
          {/* Avatar */}
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, fontWeight: 700, color: "#fff",
            boxShadow: "0 0 30px rgba(124,58,237,0.4)",
            flexShrink: 0,
          }}>
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div style={{ flex: 1 }}>
            <h1 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 40, letterSpacing: 2, color: "#fff", marginBottom: 4,
            }}>{user.name}</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>{user.email}</p>
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <div style={{
                background: "rgba(124,58,237,0.15)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: 8, padding: "8px 16px", textAlign: "center",
              }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#a855f7" }}>{watchlist.length}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>Watchlist</div>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => { onLogout(); navigate("/"); }}
            style={{
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#ef4444", padding: "10px 20px",
              borderRadius: 8, cursor: "pointer",
              fontFamily: "'Outfit',sans-serif",
              fontSize: 14, fontWeight: 600,
            }}
          >Sign Out</motion.button>
        </motion.div>

        {/* Watchlist section */}
        <h2 style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: 28, letterSpacing: 2,
          color: "#fff", marginBottom: 20,
        }}>🎯 My Watchlist</h2>

        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(124,58,237,0.2)", borderTop: "3px solid #a855f7" }}
            />
          </div>
        ) : watchlist.length === 0 ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>No movies in your watchlist yet</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/movies")}
              style={{
                background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                border: "none", color: "#fff",
                padding: "10px 24px", borderRadius: 8,
                fontFamily: "'Outfit',sans-serif",
                fontSize: 14, fontWeight: 600, cursor: "pointer",
              }}
            >Browse Movies</motion.button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 16 }}>
            {watchlist.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <MovieCard movie={movie} showRemove={true} onRemove={handleRemove} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;}`}</style>
    </div>
  );
}