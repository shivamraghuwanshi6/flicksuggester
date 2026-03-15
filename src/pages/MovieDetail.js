import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getMovie, getReviews, postReview, addToWatchlist, getWatchlist, getRecommendations } from "../api";

export default function MovieDetail({ user, onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    fetchAll();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [movieRes, reviewRes, recRes] = await Promise.all([
        getMovie(id),
        getReviews(id),
        getRecommendations(id),
      ]);
      setMovie(movieRes.data);
      setReviews(reviewRes.data);
      setRecommendations(recRes.data);
      if (user) {
        const wRes = await getWatchlist();
        setWatchlist(wRes.data);
      }
    } catch (e) {}
    finally { setLoading(false); }
  };

  const handleAddWatchlist = async () => {
    if (!user) { navigate("/auth"); return; }
    try {
      await addToWatchlist(movie.id);
      const wRes = await getWatchlist();
      setWatchlist(wRes.data);
    } catch (e) {}
  };

  const handleReview = async () => {
    if (!user) { navigate("/auth"); return; }
    if (!reviewText.trim()) return;
    setSubmitting(true);
    try {
      await postReview({ movie_id: id, rating: reviewRating, comment: reviewText });
      setReviewText("");
      setReviewRating(5);
      const res = await getReviews(id);
      setReviews(res.data);
    } catch (e) {}
    finally { setSubmitting(false); }
  };

  const inWatchlist = watchlist.some(w => w.id === movie?.id);
  const avgRating = reviews.length
    ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)
    : movie?.rating;

  if (loading) return (
    <div style={{ width: "100vw", height: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        style={{ width: 48, height: 48, borderRadius: "50%", border: "3px solid rgba(124,58,237,0.2)", borderTop: "3px solid #a855f7" }} />
    </div>
  );

  if (!movie) return (
    <div style={{ width: "100vw", height: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
      Movie not found.
    </div>
  );

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f0", fontFamily: "'Outfit',sans-serif" }}>
      <Navbar user={user} onLogout={onLogout} />

      {/* BACKDROP HERO */}
      <div style={{ position: "relative", height: "70vh", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${movie.backdrop || movie.poster})`,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "brightness(0.4)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, #0a0a0f 0%, transparent 60%)",
        }} />

        {/* Content */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "0 48px 40px",
          display: "flex", gap: 32, alignItems: "flex-end",
        }}>
          {/* Poster */}
          <motion.img
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            src={movie.poster}
            alt={movie.title}
            style={{
              width: 180, height: 270,
              objectFit: "cover", borderRadius: 12,
              boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
              border: "2px solid rgba(124,58,237,0.3)",
              flexShrink: 0,
            }}
          />

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{ flex: 1 }}
          >
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(124,58,237,0.2)",
              border: "1px solid rgba(124,58,237,0.4)",
              borderRadius: 20, padding: "3px 12px",
              fontSize: 11, color: "#a855f7",
              fontWeight: 700, letterSpacing: 2,
              marginBottom: 12, textTransform: "uppercase",
            }}>
              {movie.type === "series" ? "📺 Series" : "🎬 Movie"}
            </div>

            <h1 style={{
              fontFamily: "'Bebas Neue',sans-serif",
              fontSize: "clamp(36px,6vw,72px)",
              letterSpacing: 2, color: "#fff",
              marginBottom: 12, lineHeight: 1,
            }}>{movie.title}</h1>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
              <span style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", color: "#f59e0b", padding: "4px 12px", borderRadius: 6, fontSize: 13, fontWeight: 700 }}>
                ★ {avgRating}
              </span>
              <span style={{ background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)", color: "#a855f7", padding: "4px 12px", borderRadius: 6, fontSize: 12 }}>
                {movie.genre}
              </span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, padding: "4px 0" }}>
                {movie.year}
              </span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, padding: "4px 0" }}>
                {reviews.length} reviews
              </span>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  border: "none", color: "#fff",
                  padding: "12px 24px", borderRadius: 8,
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
                }}
              >▶ Play Now</motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={handleAddWatchlist}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: inWatchlist ? "rgba(124,58,237,0.3)" : "rgba(255,255,255,0.1)",
                  border: inWatchlist ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.2)",
                  color: inWatchlist ? "#a855f7" : "#fff",
                  padding: "12px 24px", borderRadius: 8,
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                }}
              >
                {inWatchlist ? "✓ In Watchlist" : "+ Watchlist"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ padding: "0 48px", borderBottom: "1px solid rgba(124,58,237,0.15)", display: "flex", gap: 4 }}>
        {["overview", "reviews", "recommendations"].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              background: "none", border: "none",
              color: tab === t ? "#a855f7" : "rgba(255,255,255,0.5)",
              fontFamily: "'Outfit',sans-serif",
              fontSize: 14, fontWeight: 600,
              padding: "16px 20px", cursor: "pointer",
              borderBottom: tab === t ? "2px solid #a855f7" : "2px solid transparent",
              textTransform: "capitalize", transition: "all 0.2s",
            }}
          >{t}</button>
        ))}
      </div>

      <div style={{ padding: "40px 48px 80px" }}>
        <AnimatePresence mode="wait">

          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div style={{
                background: "#12121a", border: "1px solid rgba(124,58,237,0.15)",
                borderRadius: 12, padding: 28, maxWidth: 700,
              }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, color: "#a855f7" }}>Synopsis</h3>
                <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontSize: 15 }}>
                  {movie.description}
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
                  {[
                    { label: "Genre", value: movie.genre },
                    { label: "Year", value: movie.year },
                    { label: "Rating", value: `★ ${movie.rating}` },
                    { label: "Type", value: movie.type === "series" ? "TV Series" : "Movie" },
                  ].map(item => (
                    <div key={item.label} style={{
                      background: "rgba(124,58,237,0.08)",
                      border: "1px solid rgba(124,58,237,0.15)",
                      borderRadius: 8, padding: "12px 16px",
                    }}>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{item.label}</div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* REVIEWS TAB */}
          {tab === "reviews" && (
            <motion.div key="reviews" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Add review */}
              {user ? (
                <div style={{
                  background: "#12121a", border: "1px solid rgba(124,58,237,0.2)",
                  borderRadius: 12, padding: 24, marginBottom: 28, maxWidth: 600,
                }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#a855f7" }}>Write a Review</h3>
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                      <button
                        key={n}
                        onClick={() => setReviewRating(n)}
                        style={{
                          width: 32, height: 32,
                          background: reviewRating >= n ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.05)",
                          border: reviewRating >= n ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(255,255,255,0.1)",
                          color: reviewRating >= n ? "#f59e0b" : "rgba(255,255,255,0.4)",
                          borderRadius: 4, cursor: "pointer",
                          fontSize: 12, fontWeight: 700,
                        }}
                      >{n}</button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    placeholder="Share your thoughts about this movie..."
                    style={{
                      width: "100%", background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      color: "#fff", fontFamily: "'Outfit',sans-serif",
                      fontSize: 14, padding: "12px 16px",
                      borderRadius: 8, outline: "none",
                      resize: "vertical", minHeight: 80,
                      boxSizing: "border-box",
                    }}
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={handleReview}
                    disabled={submitting}
                    style={{
                      marginTop: 12,
                      background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                      border: "none", color: "#fff",
                      padding: "10px 24px", borderRadius: 8,
                      fontFamily: "'Outfit',sans-serif",
                      fontSize: 14, fontWeight: 600, cursor: "pointer",
                    }}
                  >
                    {submitting ? "Posting..." : "Post Review"}
                  </motion.button>
                </div>
              ) : (
                <div style={{
                  background: "#12121a", border: "1px solid rgba(124,58,237,0.2)",
                  borderRadius: 12, padding: 24, marginBottom: 28, maxWidth: 600,
                  textAlign: "center",
                }}>
                  <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 12 }}>Sign in to write a review</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => navigate("/auth")}
                    style={{
                      background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                      border: "none", color: "#fff",
                      padding: "10px 24px", borderRadius: 8,
                      fontFamily: "'Outfit',sans-serif",
                      fontSize: 14, fontWeight: 600, cursor: "pointer",
                    }}
                  >Sign In</motion.button>
                </div>
              )}

              {/* Reviews list */}
              {reviews.length === 0 ? (
                <p style={{ color: "rgba(255,255,255,0.3)" }}>No reviews yet. Be the first!</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 600 }}>
                  {reviews.map(r => (
                    <motion.div
                      key={r.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        background: "#12121a",
                        border: "1px solid rgba(124,58,237,0.15)",
                        borderRadius: 12, padding: 20,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: "50%",
                            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 14, fontWeight: 700, color: "#fff",
                          }}>
                            {r.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{r.name}</div>
                            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                              {new Date(r.created_at).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <span style={{
                          background: "rgba(245,158,11,0.15)",
                          border: "1px solid rgba(245,158,11,0.3)",
                          color: "#f59e0b", padding: "4px 10px",
                          borderRadius: 6, fontSize: 13, fontWeight: 700,
                        }}>★ {r.rating}</span>
                      </div>
                      <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.6 }}>{r.comment}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* RECOMMENDATIONS TAB */}
          {tab === "recommendations" && (
            <motion.div key="recs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: "#a855f7" }}>
                🤖 Because you liked {movie.title}
              </h3>
              {recommendations.length === 0 ? (
                <p style={{ color: "rgba(255,255,255,0.3)" }}>No recommendations found.</p>
              ) : (
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {recommendations.map((rec, i) => (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <MovieCard movie={rec} onAdd={() => addToWatchlist(rec.id)} inWatchlist={watchlist.some(w => w.id === rec.id)} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea::placeholder { color: rgba(255,255,255,0.25); }
        textarea:focus { border-color: #a855f7 !important; outline: none; }
      `}</style>
    </div>
  );
}