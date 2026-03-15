import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import { getMovies, addMovie } from "../api";

export default function Admin({ user, onLogout }) {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [stats, setStats] = useState({ total: 0, movies: 0, series: 0, avgRating: 0 });
  const [tab, setTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "", genre: "", rating: "", year: "",
    description: "", poster: "", backdrop: "", type: "movie"
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!user) { navigate("/auth"); return; }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const res = await getMovies();
      const all = res.data;
      setMovies(all);
      setStats({
        total: all.length,
        movies: all.filter(m => m.type === "movie").length,
        series: all.filter(m => m.type === "series").length,
        avgRating: (all.reduce((a, m) => a + m.rating, 0) / all.length).toFixed(1),
      });
    } catch (e) {}
    finally { setLoading(false); }
  };

  const handleAdd = async () => {
    if (!form.title || !form.genre || !form.rating) {
      setSuccess("❌ Title, genre and rating are required!");
      return;
    }
    setSaving(true);
    try {
      await addMovie({
        ...form,
        rating: parseFloat(form.rating),
        year: parseInt(form.year) || new Date().getFullYear(),
      });
      setSuccess("✅ Movie added successfully!");
      setForm({ title: "", genre: "", rating: "", year: "", description: "", poster: "", backdrop: "", type: "movie" });
      fetchData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (e) {
      setSuccess("❌ Failed to add movie");
    } finally {
      setSaving(false); }
  };

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const statCards = [
    { label: "Total Titles", value: stats.total, icon: "🎬", color: "#7c3aed" },
    { label: "Movies", value: stats.movies, icon: "🎥", color: "#2563eb" },
    { label: "Series", value: stats.series, icon: "📺", color: "#059669" },
    { label: "Avg Rating", value: stats.avgRating, icon: "⭐", color: "#d97706" },
  ];

  const GENRES = ["Action","Sci-Fi","Drama","Crime","Thriller","Horror","Fantasy","Romance","Adventure"];

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(124,58,237,0.2)",
    color: "#fff", fontFamily: "'Outfit',sans-serif",
    fontSize: 14, padding: "10px 14px",
    borderRadius: 8, outline: "none",
    boxSizing: "border-box", transition: "border 0.2s",
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Outfit',sans-serif" }}>
      <Navbar user={user} onLogout={onLogout} />

      <div style={{ padding: "90px 48px 60px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{
              width: 40, height: 40,
              background: "linear-gradient(135deg,#7c3aed,#a855f7)",
              borderRadius: 10, display: "flex",
              alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}>🛡️</div>
            <h1 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: 40, letterSpacing: 3, color: "#fff",
            }}>Admin Dashboard</h1>
          </div>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            Manage your FlickSuggester database
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 32,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(124,58,237,0.15)",
          borderRadius: 10, padding: 4, width: "fit-content",
        }}>
          {[
            { id: "dashboard", label: "📊 Dashboard" },
            { id: "movies", label: "🎬 All Movies" },
            { id: "add", label: "➕ Add Movie" },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: tab === t.id
                  ? "linear-gradient(135deg,#7c3aed,#a855f7)"
                  : "transparent",
                border: "none", color: "#fff",
                fontFamily: "'Outfit',sans-serif",
                fontSize: 13, fontWeight: 600,
                padding: "8px 20px", borderRadius: 8,
                cursor: "pointer", transition: "all 0.2s",
              }}
            >{t.label}</button>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* DASHBOARD TAB */}
          {tab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {/* Stat cards */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
                gap: 16, marginBottom: 32,
              }}>
                {statCards.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    style={{
                      background: "#12121a",
                      border: `1px solid ${s.color}30`,
                      borderRadius: 12, padding: 24,
                      position: "relative", overflow: "hidden",
                    }}
                  >
                    <div style={{
                      position: "absolute", top: -20, right: -20,
                      width: 80, height: 80, borderRadius: "50%",
                      background: `${s.color}15`,
                    }} />
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                    <div style={{
                      fontSize: 36, fontWeight: 800,
                      color: s.color, fontFamily: "'Bebas Neue',sans-serif",
                      letterSpacing: 2,
                    }}>{s.value}</div>
                    <div style={{
                      fontSize: 13, color: "rgba(255,255,255,0.5)",
                      textTransform: "uppercase", letterSpacing: 1,
                    }}>{s.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Top rated */}
              <div style={{
                background: "#12121a",
                border: "1px solid rgba(124,58,237,0.15)",
                borderRadius: 12, padding: 24,
              }}>
                <h3 style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 20, letterSpacing: 2,
                  color: "#a855f7", marginBottom: 16,
                }}>🏆 Top Rated Titles</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[...movies]
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 5)
                    .map((m, i) => (
                      <div key={m.id} style={{
                        display: "flex", alignItems: "center",
                        gap: 12, padding: "10px 14px",
                        background: "rgba(124,58,237,0.06)",
                        border: "1px solid rgba(124,58,237,0.1)",
                        borderRadius: 8,
                      }}>
                        <div style={{
                          width: 28, height: 28,
                          background: i === 0 ? "linear-gradient(135deg,#f59e0b,#d97706)"
                            : "rgba(124,58,237,0.2)",
                          borderRadius: "50%",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 700,
                          color: i === 0 ? "#000" : "#a855f7",
                          flexShrink: 0,
                        }}>#{i + 1}</div>
                        <img
                          src={m.poster}
                          alt={m.title}
                          style={{
                            width: 32, height: 48,
                            objectFit: "cover", borderRadius: 4,
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{m.title}</div>
                          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{m.genre} • {m.year}</div>
                        </div>
                        <div style={{
                          background: "rgba(245,158,11,0.15)",
                          border: "1px solid rgba(245,158,11,0.3)",
                          color: "#f59e0b", padding: "3px 8px",
                          borderRadius: 4, fontSize: 12, fontWeight: 700,
                        }}>★ {m.rating}</div>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ALL MOVIES TAB */}
          {tab === "movies" && (
            <motion.div
              key="movies"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {/* Search */}
              <div style={{ position: "relative", marginBottom: 20, maxWidth: 400 }}>
                <span style={{
                  position: "absolute", left: 12, top: "50%",
                  transform: "translateY(-50%)", opacity: 0.5,
                }}>🔍</span>
                <input
                  placeholder="Search movies..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: 36 }}
                />
              </div>

              <div style={{
                background: "#12121a",
                border: "1px solid rgba(124,58,237,0.15)",
                borderRadius: 12, overflow: "hidden",
              }}>
                {/* Table header */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 100px 80px 80px 80px",
                  gap: 16, padding: "12px 20px",
                  background: "rgba(124,58,237,0.1)",
                  borderBottom: "1px solid rgba(124,58,237,0.15)",
                  fontSize: 11, fontWeight: 700,
                  color: "rgba(255,255,255,0.5)",
                  textTransform: "uppercase", letterSpacing: 1,
                }}>
                  <div>Poster</div>
                  <div>Title</div>
                  <div>Genre</div>
                  <div>Year</div>
                  <div>Rating</div>
                  <div>Type</div>
                </div>

                {/* Table rows */}
                {filtered.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "60px 1fr 100px 80px 80px 80px",
                      gap: 16, padding: "10px 20px",
                      borderBottom: "1px solid rgba(124,58,237,0.08)",
                      alignItems: "center",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(124,58,237,0.06)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <img
                      src={m.poster}
                      alt={m.title}
                      style={{
                        width: 36, height: 54,
                        objectFit: "cover", borderRadius: 4,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{m.title}</div>
                      <div style={{
                        fontSize: 11, color: "rgba(255,255,255,0.4)",
                        marginTop: 2,
                        display: "-webkit-box",
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}>{m.description}</div>
                    </div>
                    <div style={{
                      background: "rgba(124,58,237,0.15)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "#a855f7", padding: "2px 8px",
                      borderRadius: 4, fontSize: 11,
                      width: "fit-content",
                    }}>{m.genre}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{m.year}</div>
                    <div style={{
                      background: "rgba(245,158,11,0.15)",
                      border: "1px solid rgba(245,158,11,0.3)",
                      color: "#f59e0b", padding: "2px 8px",
                      borderRadius: 4, fontSize: 11, fontWeight: 700,
                      width: "fit-content",
                    }}>★ {m.rating}</div>
                    <div style={{
                      background: m.type === "series" ? "rgba(5,150,105,0.15)" : "rgba(37,99,235,0.15)",
                      border: m.type === "series" ? "1px solid rgba(5,150,105,0.3)" : "1px solid rgba(37,99,235,0.3)",
                      color: m.type === "series" ? "#10b981" : "#60a5fa",
                      padding: "2px 8px", borderRadius: 4,
                      fontSize: 10, fontWeight: 700,
                      textTransform: "uppercase", width: "fit-content",
                    }}>{m.type}</div>
                  </motion.div>
                ))}
              </div>

              <p style={{
                color: "rgba(255,255,255,0.3)", fontSize: 13,
                marginTop: 12, textAlign: "right",
              }}>Showing {filtered.length} of {movies.length} titles</p>
            </motion.div>
          )}

          {/* ADD MOVIE TAB */}
          {tab === "add" && (
            <motion.div
              key="add"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ maxWidth: 700 }}
            >
              <div style={{
                background: "#12121a",
                border: "1px solid rgba(124,58,237,0.2)",
                borderRadius: 16, padding: 32,
              }}>
                <h3 style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 24, letterSpacing: 2,
                  color: "#a855f7", marginBottom: 24,
                }}>➕ Add New Title</h3>

                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        background: success.includes("✅")
                          ? "rgba(5,150,105,0.15)" : "rgba(239,68,68,0.15)",
                        border: success.includes("✅")
                          ? "1px solid rgba(5,150,105,0.3)" : "1px solid rgba(239,68,68,0.3)",
                        color: success.includes("✅") ? "#10b981" : "#ef4444",
                        padding: "12px 16px", borderRadius: 8,
                        marginBottom: 20, fontSize: 14,
                      }}
                    >{success}</motion.div>
                  )}
                </AnimatePresence>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}>
                  {/* Title */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Title *</label>
                    <input
                      placeholder="Movie or Series title"
                      value={form.title}
                      onChange={e => setForm({ ...form, title: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  {/* Genre */}
                  <div>
                    <label style={labelStyle}>Genre *</label>
                    <select
                      value={form.genre}
                      onChange={e => setForm({ ...form, genre: e.target.value })}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      <option value="">Select genre</option>
                      {GENRES.map(g => (
                        <option key={g} value={g} style={{ background: "#12121a" }}>{g}</option>
                      ))}
                    </select>
                  </div>

                  {/* Type */}
                  <div>
                    <label style={labelStyle}>Type *</label>
                    <select
                      value={form.type}
                      onChange={e => setForm({ ...form, type: e.target.value })}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      <option value="movie" style={{ background: "#12121a" }}>Movie</option>
                      <option value="series" style={{ background: "#12121a" }}>Series</option>
                    </select>
                  </div>

                  {/* Rating */}
                  <div>
                    <label style={labelStyle}>Rating * (0-10)</label>
                    <input
                      placeholder="e.g. 8.5"
                      value={form.rating}
                      onChange={e => setForm({ ...form, rating: e.target.value })}
                      style={inputStyle}
                      type="number" min="0" max="10" step="0.1"
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label style={labelStyle}>Year</label>
                    <input
                      placeholder="e.g. 2024"
                      value={form.year}
                      onChange={e => setForm({ ...form, year: e.target.value })}
                      style={inputStyle}
                      type="number"
                    />
                  </div>

                  {/* Poster URL */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Poster URL</label>
                    <input
                      placeholder="https://..."
                      value={form.poster}
                      onChange={e => setForm({ ...form, poster: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  {/* Backdrop URL */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Backdrop URL</label>
                    <input
                      placeholder="https://..."
                      value={form.backdrop}
                      onChange={e => setForm({ ...form, backdrop: e.target.value })}
                      style={inputStyle}
                    />
                  </div>

                  {/* Description */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Description</label>
                    <textarea
                      placeholder="Brief description..."
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                      style={{
                        ...inputStyle,
                        resize: "vertical", minHeight: 80,
                      }}
                    />
                  </div>
                </div>

                {/* Preview */}
                {form.poster && (
                  <div style={{ marginTop: 16 }}>
                    <label style={labelStyle}>Poster Preview</label>
                    <img
                      src={form.poster}
                      alt="preview"
                      style={{
                        width: 80, height: 120,
                        objectFit: "cover", borderRadius: 6,
                        border: "1px solid rgba(124,58,237,0.3)",
                      }}
                      onError={e => e.target.style.display = "none"}
                    />
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAdd}
                  disabled={saving}
                  style={{
                    marginTop: 24, width: "100%",
                    background: saving
                      ? "rgba(124,58,237,0.4)"
                      : "linear-gradient(135deg,#7c3aed,#a855f7)",
                    border: "none", color: "#fff",
                    fontFamily: "'Outfit',sans-serif",
                    fontSize: 15, fontWeight: 600,
                    padding: "14px 0", borderRadius: 8,
                    cursor: saving ? "not-allowed" : "pointer",
                    boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
                  }}
                >
                  {saving ? "Adding..." : "➕ Add to Database"}
                </motion.button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        input:focus, select:focus, textarea:focus { border-color: #a855f7 !important; outline: none; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }
        option { background: #12121a; color: #fff; }
      `}</style>
    </div>
  );
}

const labelStyle = {
  display: "block", fontSize: 11,
  color: "rgba(255,255,255,0.5)",
  marginBottom: 6, textTransform: "uppercase",
  letterSpacing: 1,
};