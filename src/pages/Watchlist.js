import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getWatchlist, removeWatchlist } from "../api";

export default function Watchlist({ user, onLogout }) {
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

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Outfit',sans-serif" }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ padding: "100px 48px 60px" }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, letterSpacing: 3, color: "#fff" }}>🎯 My Watchlist</h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 4 }}>{watchlist.length} movies saved</p>
        </div>

        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: 80 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(124,58,237,0.2)", borderTop: "3px solid #a855f7" }}
            />
          </div>
        ) : watchlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: 80 }}
          >
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎬</div>
            <h2 style={{ color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>Your watchlist is empty</h2>
            <p style={{ color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>Add movies you want to watch later</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/movies")}
              style={{
                background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                border: "none", color: "#fff",
                padding: "12px 28px", borderRadius: 8,
                cursor: "pointer", fontSize: 14,
                fontFamily: "'Outfit',sans-serif", fontWeight: 600,
              }}
            >Browse Movies</motion.button>
          </motion.div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 16 }}>
            <AnimatePresence>
              {watchlist.map((movie, i) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <MovieCard
                    movie={movie}
                    showRemove={true}
                    onRemove={handleRemove}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;}`}</style>
    </div>
  );
}