import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getMovies, addToWatchlist, getWatchlist } from "../api";

export default function Series({ user, onLogout }) {
  const navigate = useNavigate();
  const [series, setSeries] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchSeries(); }, []);
  useEffect(() => { if (user) fetchWatchlist(); }, [user]);

  const fetchSeries = async () => {
    try {
      const res = await getMovies({ type: "series" });
      setSeries(res.data);
    } catch (e) {}
    finally { setLoading(false); }
  };

  const fetchWatchlist = async () => {
    try { const res = await getWatchlist(); setWatchlist(res.data); } catch (e) {}
  };

  const handleAdd = async (movie_id) => {
    if (!user) { navigate("/auth"); return; }
    try { await addToWatchlist(movie_id); fetchWatchlist(); } catch (e) {}
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Outfit',sans-serif" }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ padding: "100px 48px 60px" }}>
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, letterSpacing: 3, color: "#fff" }}>📺 Series</h1>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 4 }}>{series.length} series available</p>
        </div>

        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: 80 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(124,58,237,0.2)", borderTop: "3px solid #a855f7" }}
            />
          </div>
        ) : series.length === 0 ? (
          <div style={{ textAlign: "center", padding: 80 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>📺</div>
            <h2 style={{ color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>No series yet</h2>
            <p style={{ color: "rgba(255,255,255,0.3)", marginBottom: 24 }}>Add series from the database to see them here</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/home")}
              style={{
                background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                border: "none", color: "#fff",
                padding: "12px 28px", borderRadius: 8,
                cursor: "pointer", fontSize: 14,
                fontFamily: "'Outfit',sans-serif", fontWeight: 600,
              }}
            >Go to Home</motion.button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))", gap: 16 }}>
            {series.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <MovieCard
                  movie={s}
                  onAdd={handleAdd}
                  inWatchlist={watchlist.some(w => w.id === s.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap'); *{box-sizing:border-box;}`}</style>
    </div>
  );
}