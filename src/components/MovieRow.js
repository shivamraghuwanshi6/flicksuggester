import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import MovieCard from "./MovieCard";
import TrailerModal from "./TrailerModal";

export default function MovieRow({ title, icon, movies, onAdd, watchlist = [], onNavigate, loading }) {
  const rowRef = useRef(null);
  const [trailerMovie, setTrailerMovie] = useState(null);

  const skeletons = Array(8).fill(null);

  return (
    <div style={{ padding: "0 0 48px" }}>
      {/* Header */}
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px", marginBottom: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>{icon}</span>
          <h2 style={{
            fontFamily: "'Bebas Neue',sans-serif",
            fontSize: 22, letterSpacing: 2,
            color: "#fff", margin: 0,
          }}>{title}</h2>
        </div>
        {onNavigate && (
          <motion.span
            whileHover={{ x: 4 }}
            onClick={onNavigate}
            style={{
              color: "#a855f7", fontSize: 13,
              cursor: "pointer", fontFamily: "'Outfit',sans-serif",
              fontWeight: 500,
            }}
          >See All →</motion.span>
        )}
      </div>

      {/* Row */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => rowRef.current?.scrollBy({ left: -600, behavior: "smooth" })}
          style={{
            position: "absolute", left: 4, top: "50%",
            transform: "translateY(-50%)", zIndex: 10,
            background: "rgba(10,10,15,0.95)",
            border: "1px solid rgba(124,58,237,0.3)",
            color: "#fff", width: 36, height: 72,
            borderRadius: 4, cursor: "pointer",
            fontSize: 20, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
        >‹</button>

        <div ref={rowRef} style={{
          display: "flex", gap: 10,
          padding: "8px 48px 60px",
          overflowX: "auto", scrollbarWidth: "none",
          overflowY: "visible",
        }}>
          {loading
            ? skeletons.map((_, i) => <MovieCard key={i} loading={true} />)
            : movies.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onAdd={onAdd}
                inWatchlist={watchlist.some(w => w && w.id === movie.id)}
                onTrailer={() => setTrailerMovie(movie)}
              />
            ))
          }
        </div>

        <button
          onClick={() => rowRef.current?.scrollBy({ left: 600, behavior: "smooth" })}
          style={{
            position: "absolute", right: 4, top: "50%",
            transform: "translateY(-50%)", zIndex: 10,
            background: "rgba(10,10,15,0.95)",
            border: "1px solid rgba(124,58,237,0.3)",
            color: "#fff", width: 36, height: 72,
            borderRadius: 4, cursor: "pointer",
            fontSize: 20, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
        >›</button>
      </div>

      {/* Trailer Modal */}
      {trailerMovie && (
        <TrailerModal
          movie={trailerMovie}
          onClose={() => setTrailerMovie(null)}
        />
      )}

      <style>{`div::-webkit-scrollbar{display:none}`}</style>
    </div>
  );
}