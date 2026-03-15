
import TrailerModal from "../components/TrailerModal";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieRow from "../components/MovieRow";
import SearchBar from "../components/SearchBar";
import { getMovies, addToWatchlist, getWatchlist } from "../api";

export default function Home({ user, onLogout }) {
  const navigate = useNavigate();
  const [allMovies, setAllMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => { fetchMovies(); }, []);
  useEffect(() => { if (user) fetchWatchlist(); }, [user]);

  useEffect(() => {
    if (allMovies.length === 0) return;
    const timer = setInterval(() => {
      setHeroIndex(i => (i + 1) % Math.min(allMovies.length, 5));
    }, 5000);
    return () => clearInterval(timer);
  }, [allMovies]);

  const fetchMovies = async () => {
    try {
      const res = await getMovies();
      console.log("Movies loaded:", res.data.length);
      setAllMovies(res.data);
    } catch (e) {
      console.error("Failed to fetch movies:", e);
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
    if (!q) { setSearching(false); setSearchResults([]); return; }
    setSearching(true);
    try {
      const res = await getMovies({ search: q });
      setSearchResults(res.data);
    } catch (e) {}
  };

  const trending = allMovies.filter(m => m.rating >= 8.5);
  const topRated = [...allMovies].sort((a, b) => b.rating - a.rating).slice(0, 12);
  const scifi    = allMovies.filter(m => m.genre === "Sci-Fi");
  const action   = allMovies.filter(m => m.genre === "Action");
  const drama    = allMovies.filter(m => m.genre === "Drama");
  const hero     = allMovies[heroIndex];

  if (loading) return (
    <div style={{
      width: "100vw", height: "100vh", background: "#0a0a0f",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        style={{
          width: 48, height: 48, borderRadius: "50%",
          border: "3px solid rgba(124,58,237,0.2)",
          borderTop: "3px solid #a855f7",
        }}
      />
    </div>
  );

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0" }}>
      <Navbar user={user} onLogout={onLogout} />

      {/* HERO */}
      {hero && (
        <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{
                position: "absolute", inset: 0,
                backgroundImage: `url(${hero.backdrop || hero.poster})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </AnimatePresence>

          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(10,10,15,0.95) 35%, rgba(10,10,15,0.3) 100%), linear-gradient(to top, rgba(10,10,15,1) 0%, transparent 50%)",
          }} />

          {/* Search */}
          <div style={{
            position: "absolute", top: 80, left: 0, right: 0,
            display: "flex", justifyContent: "center",
            padding: "16px 48px", zIndex: 5,
          }}>
            <SearchBar onSearch={handleSearch} />
          </div>

          {/* Hero content */}
          <motion.div
            key={`content-${heroIndex}`}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              position: "absolute", bottom: "18%", left: "48px",
              maxWidth: 580, zIndex: 2,
            }}
          >
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "linear-gradient(135deg,rgba(124,58,237,0.3),rgba(168,85,247,0.3))",
              border: "1px solid rgba(124,58,237,0.5)",
              borderRadius: 20, padding: "4px 14px",
              fontSize: 11, fontWeight: 700,
              letterSpacing: 2, color: "#a855f7",
              fontFamily: "'Outfit',sans-serif",
              marginBottom: 16, textTransform: "uppercase",
            }}>✦ Featured</div>

            <h1 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: "clamp(48px,7vw,88px)",
              lineHeight: 1, letterSpacing: 2,
              color: "#fff", marginBottom: 16,
              textShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}>{hero.title}</h1>

            <div style={{
              display: "flex", gap: 12, alignItems: "center",
              marginBottom: 16, flexWrap: "wrap",
            }}>
              <span style={{
                background: "rgba(245,158,11,0.15)",
                border: "1px solid rgba(245,158,11,0.4)",
                color: "#f59e0b", padding: "3px 10px",
                borderRadius: 4, fontSize: 13, fontWeight: 700,
                fontFamily: "'Outfit',sans-serif",
              }}>★ {hero.rating}</span>
              <span style={{
                background: "rgba(124,58,237,0.2)",
                border: "1px solid rgba(124,58,237,0.4)",
                color: "#a855f7", padding: "3px 10px",
                borderRadius: 4, fontSize: 12,
                fontFamily: "'Outfit',sans-serif",
              }}>{hero.genre}</span>
              <span style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 13, fontFamily: "'Outfit',sans-serif",
              }}>{hero.year}</span>
            </div>

            <p style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: 15, lineHeight: 1.7,
              marginBottom: 28, maxWidth: 480,
              fontFamily: "'Outfit',sans-serif",
            }}>{hero.description}</p>

            <div style={{ display: "flex", gap: 12 }}>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/movie/${hero.id}`)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  border: "none", color: "#fff",
                  padding: "14px 28px", borderRadius: 8,
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 15, fontWeight: 600, cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
                }}
              >▶ Watch Now</motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => handleAdd(hero.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "#fff", padding: "14px 28px",
                  borderRadius: 8, fontFamily: "'Outfit',sans-serif",
                  fontSize: 15, fontWeight: 600, cursor: "pointer",
                }}
              >+ Watchlist</motion.button>
            </div>
          </motion.div>

          {/* Dots */}
          <div style={{
            position: "absolute", bottom: "8%", right: 48,
            display: "flex", gap: 8, zIndex: 2,
          }}>
            {allMovies.slice(0, 5).map((_, i) => (
              <div key={i} onClick={() => setHeroIndex(i)} style={{
                width: i === heroIndex ? 28 : 8, height: 8,
                borderRadius: 4, cursor: "pointer", transition: "all 0.3s",
                background: i === heroIndex ? "#a855f7" : "rgba(255,255,255,0.3)",
              }} />
            ))}
          </div>
        </div>
      )}

      {/* Search results */}
      <AnimatePresence>
        {searching && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ padding: "40px 48px" }}
          >
            <h2 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 24, letterSpacing: 2, marginBottom: 20, color: "#fff",
            }}>🔍 Search Results ({searchResults.length})</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              {searchResults.map(movie => (
                <div key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)}
                  style={{
                    display: "flex", gap: 12, alignItems: "center",
                    background: "#16162a",
                    border: "1px solid rgba(124,58,237,0.2)",
                    borderRadius: 8, padding: 12, cursor: "pointer", width: 280,
                  }}
                >
                  <img src={movie.poster} alt={movie.title}
                    style={{ width: 48, height: 72, objectFit: "cover", borderRadius: 4 }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", fontFamily: "'Outfit',sans-serif", marginBottom: 4 }}>{movie.title}</div>
                    <div style={{ fontSize: 12, color: "#a855f7", fontFamily: "'Outfit',sans-serif" }}>{movie.genre} • {movie.year}</div>
                    <div style={{ fontSize: 12, color: "#f59e0b", fontFamily: "'Outfit',sans-serif" }}>★ {movie.rating}</div>
                  </div>
                </div>
              ))}
              {searchResults.length === 0 && (
                <p style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'Outfit',sans-serif" }}>No results found.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Movie rows */}
      {!searching && (
        <div style={{ paddingTop: 40 }}>
          <MovieRow title="TRENDING NOW"  icon="🔥" movies={trending}  onAdd={handleAdd} watchlist={watchlist} onNavigate={() => navigate("/movies")} />
          <MovieRow title="TOP RATED"     icon="⭐" movies={topRated}  onAdd={handleAdd} watchlist={watchlist} onNavigate={() => navigate("/movies")} />
          <MovieRow title="SCI-FI PICKS"  icon="🚀" movies={scifi}     onAdd={handleAdd} watchlist={watchlist} onNavigate={() => navigate("/movies")} />
          <MovieRow title="ACTION HITS"   icon="💥" movies={action}    onAdd={handleAdd} watchlist={watchlist} onNavigate={() => navigate("/movies")} />
          <MovieRow title="DRAMA"         icon="🎭" movies={drama}     onAdd={handleAdd} watchlist={watchlist} onNavigate={() => navigate("/movies")} />
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0a0f; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}