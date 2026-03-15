import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

function SkeletonCard() {
  return (
    <div style={{
      width: 155, height: 232, borderRadius: 8,
      background: "linear-gradient(90deg, #1a1a2e 25%, #2d1b69 50%, #1a1a2e 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.5s infinite",
      flexShrink: 0,
    }}>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}

export default function MovieCard({ movie, onAdd, inWatchlist, showRemove, onRemove, onTrailer, loading }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (loading) return <SkeletonCard />;

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.12, zIndex: 50 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: "relative",
        flexShrink: 0,
        width: 155,
        borderRadius: 8,
        cursor: "pointer",
        zIndex: hovered ? 50 : 1,
        transformOrigin: "center bottom",
      }}
    >
      {/* Poster */}
      <div
        onClick={() => navigate(`/movie/${movie.id}`)}
        style={{
          width: 155, height: 232,
          borderRadius: 8, overflow: "hidden",
          background: "linear-gradient(135deg,#1a1a2e,#2d1b69)",
          border: hovered ? "2px solid rgba(168,85,247,0.6)" : "2px solid transparent",
          transition: "border 0.2s",
          boxShadow: hovered ? "0 0 20px rgba(124,58,237,0.4)" : "none",
        }}
      >
        {!imgError ? (
          <img
            src={movie.poster}
            alt={movie.title}
            onError={() => setImgError(true)}
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", display: "block",
              transition: "transform 0.4s",
              transform: hovered ? "scale(1.08)" : "scale(1)",
            }}
          />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            padding: 12, textAlign: "center",
            background: "linear-gradient(135deg,#1a1a2e,#2d1b69)",
          }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
            <div style={{
              fontSize: 11, fontWeight: 600,
              color: "rgba(255,255,255,0.8)",
              fontFamily: "'Outfit',sans-serif",
            }}>{movie.title}</div>
          </div>
        )}
      </div>

      {/* Play Button Overlay - Shows on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              position: "absolute",
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 60,
            }}
          >
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onTrailer && onTrailer(movie);
              }}
              style={{
                width: 48, height: 48,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                border: "2px solid rgba(255,255,255,0.3)",
                color: "#fff",
                fontSize: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 0 30px rgba(124,58,237,0.6)",
              }}
            >
              ▶
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rating badge */}
      <div style={{
        position: "absolute", top: 8, right: 8,
        background: "rgba(0,0,0,0.85)",
        border: "1px solid rgba(245,158,11,0.5)",
        borderRadius: 4, padding: "2px 6px",
        fontSize: 10, fontWeight: 700,
        color: "#f59e0b",
        fontFamily: "'Outfit',sans-serif",
        backdropFilter: "blur(4px)",
      }}>★ {movie.rating}</div>

      {/* Type badge */}
      {movie.type === "series" && (
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: "rgba(124,58,237,0.85)",
          borderRadius: 4, padding: "2px 6px",
          fontSize: 9, fontWeight: 700,
          color: "#fff", fontFamily: "'Outfit',sans-serif",
        }}>SERIES</div>
      )}

      {/* Hover overlay with details */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "absolute",
              top: "100%", left: "50%",
              transform: "translateX(-50%)",
              width: 200,
              background: "#1a1a2e",
              border: "1px solid rgba(124,58,237,0.3)",
              borderRadius: "0 0 8px 8px",
              padding: 12, zIndex: 100,
              boxShadow: "0 16px 40px rgba(0,0,0,0.9)",
            }}
          >
            {/* Title */}
            <div style={{
              fontSize: 13, fontWeight: 700,
              color: "#fff", fontFamily: "'Outfit',sans-serif",
              marginBottom: 6, whiteSpace: "nowrap",
              overflow: "hidden", textOverflow: "ellipsis",
            }}>{movie.title}</div>

            {/* Meta */}
            <div style={{
              display: "flex", gap: 6, marginBottom: 8,
              flexWrap: "wrap",
            }}>
              <span style={{
                background: "rgba(124,58,237,0.3)",
                border: "1px solid rgba(124,58,237,0.5)",
                color: "#a855f7", padding: "2px 7px",
                borderRadius: 3, fontSize: 10,
                fontFamily: "'Outfit',sans-serif",
              }}>{movie.genre}</span>
              <span style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 10, fontFamily: "'Outfit',sans-serif",
                padding: "2px 0",
              }}>{movie.year}</span>
            </div>

            {/* Description */}
            <p style={{
              fontSize: 11, color: "rgba(255,255,255,0.6)",
              fontFamily: "'Outfit',sans-serif",
              lineHeight: 1.5, marginBottom: 10,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}>{movie.description}</p>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 6 }}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/movie/${movie.id}`)}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                  border: "none", color: "#fff",
                  padding: "7px 0", borderRadius: 5,
                  cursor: "pointer", fontSize: 11,
                  fontFamily: "'Outfit',sans-serif",
                  fontWeight: 600,
                }}
              >▶ Play</motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onTrailer && onTrailer(movie);
                }}
                style={{
                  background: "rgba(239,68,68,0.2)",
                  border: "1px solid rgba(239,68,68,0.4)",
                  color: "#ef4444", padding: "7px 10px",
                  borderRadius: 5, cursor: "pointer", fontSize: 11,
                }}
              >🎬 Trailer</motion.button>

              {showRemove ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => { e.stopPropagation(); onRemove(movie.id); }}
                  style={{
                    background: "rgba(239,68,68,0.2)",
                    border: "1px solid rgba(239,68,68,0.4)",
                    color: "#ef4444", padding: "7px 10px",
                    borderRadius: 5, cursor: "pointer", fontSize: 11,
                  }}
                >✕</motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => { e.stopPropagation(); onAdd && onAdd(movie.id); }}
                  style={{
                    background: inWatchlist ? "rgba(124,58,237,0.3)" : "rgba(255,255,255,0.1)",
                    border: inWatchlist ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.2)",
                    color: inWatchlist ? "#a855f7" : "#fff",
                    padding: "7px 10px", borderRadius: 5,
                    cursor: "pointer", fontSize: 13,
                  }}
                >{inWatchlist ? "✓" : "+"}</motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}