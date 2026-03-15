import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import { getMovies, addToWatchlist, getWatchlist } from "../api";

const GENRES = ["All","Action","Sci-Fi","Drama","Crime","Thriller","Horror","Fantasy","Romance","Adventure"];

export default function Movies({ user, onLogout }) {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchMovies(); }, [genre]);
  useEffect(() => { if (user) fetchWatchlist(); }, [user]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = { type: "movie" };
      if (genre !== "All") params.genre = genre;
      const res = await getMovies(params);
      setMovies(res.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const fetchWatchlist = async () => {
    try {
      const res = await getWatchlist();
      setWatchlist(res.data);
    } catch (e) {}
  };

  const handleAdd = async (movie_id) => {
    if (!user) { navigate("/auth"); return; }
    try {
      await addToWatchlist(movie_id);
      fetchWatchlist();
    } catch (e) {}
  };

  const handleSearch = async (q) => {
    if (!q) { fetchMovies(); return; }
    try {
      const res = await getMovies({ search: q, type: "movie" });
      setMovies(res.data);
    } catch (e) {}
  };

  return (
    <div style={{
      background: "#0a0a0f", minHeight: "100vh",
      color: "#f0f0f0", fontFamily: "'Outfit',sans-serif",
    }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ padding: "100px 48px 60px" }}>

        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 32,
          flexWrap: "wrap", gap: 16,
        }}>
          <div>
            <h1 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 48, letterSpacing: 3, color: "#fff",
            }}>🎬 Movies</h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 4 }}>
              {movies.length} titles available
            </p>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Genre filters */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {GENRES.map(g => (
            <motion.button
              key={g}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGenre(g)}
              style={{
                background: genre === g
                  ? "linear-gradient(135deg,#7c3aed,#a855f7)"
                  : "rgba(255,255,255,0.05)",
                border: genre === g
                  ? "none"
                  : "1px solid rgba(124,58,237,0.2)",
                color: genre === g ? "#fff" : "rgba(255,255,255,0.6)",
                padding: "7px 18px", borderRadius: 20,
                cursor: "pointer", fontSize: 13,
                fontFamily: "'Outfit',sans-serif",
                transition: "all 0.2s",
              }}
            >{g}</motion.button>
          ))}
        </div>

        {/* Loading spinner */}
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: 80 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{
                width: 40, height: 40, borderRadius: "50%",
                border: "3px solid rgba(124,58,237,0.2)",
                borderTop: "3px solid #a855f7",
              }}
            />
          </div>
        ) : movies.length === 0 ? (
          <div style={{
            textAlign: "center", padding: 80,
            color: "rgba(255,255,255,0.3)", fontSize: 18,
          }}>
            No movies found for this genre.
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))",
              gap: 16,
            }}
          >
            {movies.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <MovieCard
                  movie={movie}
                  onAdd={handleAdd}
                  inWatchlist={watchlist.some(w => w.id === movie.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}