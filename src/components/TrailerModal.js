import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// Updated with working YouTube trailer URLs
const TRAILERS = {
  // Existing movies
  "Interstellar": "https://www.youtube.com/embed/2LqzF5WauAw",
  "Inception": "https://www.youtube.com/embed/YoHD9XEInc0",
  "The Dark Knight": "https://www.youtube.com/embed/EXeTwQWrcwY",
  "Parasite": "https://www.youtube.com/embed/5xH0HfJHsaY",
  "The Matrix": "https://www.youtube.com/embed/vKQi3bBA1y8",
  "Joker": "https://www.youtube.com/embed/zAGVQLHvwOY",
  "Dune": "https://www.youtube.com/embed/8g18jFHCLXk",
  "Oppenheimer": "https://www.youtube.com/embed/uYPbbksJxIg",
  "Fight Club": "https://www.youtube.com/embed/qtRKdVHc-cE",
  "Pulp Fiction": "https://www.youtube.com/embed/s7EdQ4FqbhY",
  "The Godfather": "https://www.youtube.com/embed/sY1S34973zA",
  "The Shawshank Redemption": "https://www.youtube.com/embed/6hB3S9bIaco",
  "Goodfellas": "https://www.youtube.com/embed/qo5jJpHtI1Y",
  "Avengers Endgame": "https://www.youtube.com/embed/TcMBFSGVi1c",
  "Gladiator": "https://www.youtube.com/embed/owK1qxDselE",
  "Mad Max Fury Road": "https://www.youtube.com/embed/hEJnMQG9ev8",
  "Blade Runner 2049": "https://www.youtube.com/embed/gCcx85zbxz4",
  "Arrival": "https://www.youtube.com/embed/tFMo3UJ4B4g",
  "Whiplash": "https://www.youtube.com/embed/7d_jQycdQGo",
  "Django Unchained": "https://www.youtube.com/embed/0fUCuvNlOCg",
  "The Departed": "https://www.youtube.com/embed/iojhqm0JTW4",
  "No Country for Old Men": "https://www.youtube.com/embed/38A__WT3-o0",
  "La La Land": "https://www.youtube.com/embed/0pdqf4P9MB8",
  "The Lord of the Rings": "https://www.youtube.com/embed/V75dMMIW2B4",
  "Inglourious Basterds": "https://www.youtube.com/embed/KnrRy6kSFF0",
  "The Dark Knight Rises": "https://www.youtube.com/embed/g8evyE9TuYk",
  "The Prestige": "https://www.youtube.com/embed/o4gHCmTQDVI",
  "Memento": "https://www.youtube.com/embed/4CV41hoyS8A",
  "Hereditary": "https://www.youtube.com/embed/V6wWKNij_1M",
  "Get Out": "https://www.youtube.com/embed/DzfpyUB60YY",
  "Stranger Things": "https://www.youtube.com/embed/b9EkMc79ZSU",
  "The Crown": "https://www.youtube.com/embed/JWtnJjn6r0c",
  "Dark": "https://www.youtube.com/embed/rrwycJ08PSA",
  "Chernobyl": "https://www.youtube.com/embed/s9APLXM9Ei8",
  "Squid Game": "https://www.youtube.com/embed/oqxAJKy0ii4",
  "The Witcher": "https://www.youtube.com/embed/ndl1W4ltcmg",
  "Breaking Bad": "https://www.youtube.com/embed/HhesaQXLuRY",
  
  // New Action Movies
  "John Wick": "https://www.youtube.com/embed/C0BMx-qxsP4",
  "John Wick: Chapter 2": "https://www.youtube.com/embed/XGk2EfbD_Ps",
  "John Wick: Chapter 3 – Parabellum": "https://www.youtube.com/embed/M7XM597XO94",
  "John Wick: Chapter 4": "https://www.youtube.com/embed/qEVUtrk8_B4",
  "Mission: Impossible - Ghost Protocol": "https://www.youtube.com/embed/EDGYVFZxsXQ",
  "Mission: Impossible - Rogue Nation": "https://www.youtube.com/embed/gOW_azQbOjw",
  "Mission: Impossible - Fallout": "https://www.youtube.com/embed/wb49-oV0F78",
  "Mission: Impossible - Dead Reckoning Part One": "https://www.youtube.com/embed/avz06PDqDbM",
  "Die Hard": "https://www.youtube.com/embed/jaJuwKCmJbY",
  "Die Hard 2": "https://www.youtube.com/embed/rH9n5OinOdo",
  "Die Hard with a Vengeance": "https://www.youtube.com/embed/gO1yc6nHWvs",
  "Live Free or Die Hard": "https://www.youtube.com/embed/dj7sNGp6pVg",
  "A Good Day to Die Hard": "https://www.youtube.com/embed/8LBvHvCk1qA",
  "The Bourne Identity": "https://www.youtube.com/embed/FpKaB5dvQ4g",
  "The Bourne Supremacy": "https://www.youtube.com/embed/SiZmcXz6H2k",
  "The Bourne Ultimatum": "https://www.youtube.com/embed/3znd9nD8d4M",
  "The Bourne Legacy": "https://www.youtube.com/embed/1VoX1nI9U4Q",
  "Jason Bourne": "https://www.youtube.com/embed/F4gJsKZvqE4",
  "Top Gun": "https://www.youtube.com/embed/xa_z57Uatk0",
  "Top Gun: Maverick": "https://www.youtube.com/embed/giXco2jaZ_4",
  
  // Sci-Fi Movies
  "Avatar": "https://www.youtube.com/embed/5PSNL1qE6VY",
  "Avatar: The Way of Water": "https://www.youtube.com/embed/d9MyW72ELq0",
  "Edge of Tomorrow": "https://www.youtube.com/embed/vw61gCe2oqI",
  "Looper": "https://www.youtube.com/embed/2GfxOCiN2jA",
  "Source Code": "https://www.youtube.com/embed/NkTrG-gDQ98",
  "Gravity": "https://www.youtube.com/embed/OiTiKOy_PoY",
  "The Martian": "https://www.youtube.com/embed/ej3ioOneTy8",
  "The Matrix Reloaded": "https://www.youtube.com/embed/kYzz0FSgpSU",
  "The Matrix Revolutions": "https://www.youtube.com/embed/hMbexEPAOQI",
  "The Matrix Resurrections": "https://www.youtube.com/embed/9ix7TUGVYIo",
  "Dune: Part Two": "https://www.youtube.com/embed/U2Qp5pL3ovA",
  
  // Series
  "Game of Thrones": "https://www.youtube.com/embed/gcTkNV5Vg1E",
  "House of the Dragon": "https://www.youtube.com/embed/DotnJ7tTA34",
  "The Last of Us": "https://www.youtube.com/embed/uLtkt8BonwM",
  "The Mandalorian": "https://www.youtube.com/embed/aOC8E8z_ifw",
  "Loki": "https://www.youtube.com/embed/nW948Va-l10",
  "WandaVision": "https://www.youtube.com/embed/sj9J2ecsSpo",
  "The Boys": "https://www.youtube.com/embed/tcrNsIaQkb4",
  "Gen V": "https://www.youtube.com/embed/6uVb5T7I0cM",
  "Invincible": "https://www.youtube.com/embed/-bfAVpuko5o",
  "Arcane": "https://www.youtube.com/embed/3X9LvC9WkkQ",
  "Blue Eye Samurai": "https://www.youtube.com/embed/SwiEg9N6UPg",
  "Silo": "https://www.youtube.com/embed/8ZYhuvIv4pA",
  "Foundation": "https://www.youtube.com/embed/UVaOdG_Zz9A",
  "Severance": "https://www.youtube.com/embed/xEQP4VVuyrY",
  "Ted Lasso": "https://www.youtube.com/embed/3u7EIiohs6U",
  
  // More Popular Movies
  "The Social Network": "https://www.youtube.com/embed/lB95KLmpLR4",
  "The Wolf of Wall Street": "https://www.youtube.com/embed/iszwuX1AK6A",
  "The Big Short": "https://www.youtube.com/embed/vgqG3ITMv1Q",
  "Moneyball": "https://www.youtube.com/embed/AiAHlZVgXjk",
  "The Irishman": "https://www.youtube.com/embed/WHXxVmeGQUc",
  "The Revenant": "https://www.youtube.com/embed/LoebZZ8K5N0",
  "12 Years a Slave": "https://www.youtube.com/embed/02bItnsGI6Y",
  "The Pianist": "https://www.youtube.com/embed/6W2GSCjfD0Y",
  "Schindler's List": "https://www.youtube.com/embed/gG22XNhtnoY",
  "Saving Private Ryan": "https://www.youtube.com/embed/9CiW_DgxCnQ",
  "Full Metal Jacket": "https://www.youtube.com/embed/x9f6JaaX7Wg",
  "Apocalypse Now": "https://www.youtube.com/embed/FTjG-Aux_yQ",
  "1917": "https://www.youtube.com/embed/YqNYrYUiMfg",
  "Dunkirk": "https://www.youtube.com/embed/F-eMt3SrfFU",
  "Hacksaw Ridge": "https://www.youtube.com/embed/s2-1hz1juBI",
  
  // Horror Movies
  "The Conjuring": "https://www.youtube.com/embed/k10ETZ41q5o",
  "The Conjuring 2": "https://www.youtube.com/embed/VFsmuRPClr4",
  "The Conjuring: The Devil Made Me Do It": "https://www.youtube.com/embed/h9Q4zZS2v1k",
  "Insidious": "https://www.youtube.com/embed/zuZnRUcoWos",
  "Insidious: Chapter 2": "https://www.youtube.com/embed/cgXXkNk7j4w",
  "Insidious: Chapter 3": "https://www.youtube.com/embed/dCGQYh_dgFw",
  "Insidious: The Last Key": "https://www.youtube.com/embed/acQaYjH0oNU",
  "A Quiet Place": "https://www.youtube.com/embed/WR7cc5t7tv8",
  "A Quiet Place Part II": "https://www.youtube.com/embed/BpdDN9d9Jio",
  "The Nun": "https://www.youtube.com/embed/pzD9zGcUNrw",
  "The Nun II": "https://www.youtube.com/embed/QF-oyCwaArU",
  "Annabelle": "https://www.youtube.com/embed/paFgQNPGz8w",
  "Annabelle: Creation": "https://www.youtube.com/embed/KisPhy7T__Q",
  "Annabelle Comes Home": "https://www.youtube.com/embed/bCxm7cTpBAs",
  "The Ring": "https://www.youtube.com/embed/YZi8l9xhwmw",
  "The Grudge": "https://www.youtube.com/embed/rCssIq2I2tM",
  "It": "https://www.youtube.com/embed/FnCdOQsX5kc",
  "It Chapter Two": "https://www.youtube.com/embed/xhJ5P7Up3jA",
  "The Exorcist": "https://www.youtube.com/embed/YDGw1MTEe9k",
  "The Shining": "https://www.youtube.com/embed/5Cb3ik6zP2I",
  "Doctor Sleep": "https://www.youtube.com/embed/BOzFZxB-8cw"
};

export default function TrailerModal({ movie, onClose }) {
  console.log("TrailerModal opened for:", movie); // Add this for debugging
  
  if (!movie) return null;
  
  const trailerUrl = TRAILERS[movie.title];
  console.log("Trailer URL:", trailerUrl); // Add this for debugging

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 1000,
          background: "rgba(0,0,0,0.92)",
          display: "flex", alignItems: "center", justifyContent: "center",
          backdropFilter: "blur(8px)",
        }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          style={{
            width: "90%", maxWidth: 900,
            background: "#12121a",
            border: "1px solid rgba(124,58,237,0.3)",
            borderRadius: 16, overflow: "hidden",
            boxShadow: "0 24px 80px rgba(0,0,0,0.9), 0 0 40px rgba(124,58,237,0.2)",
          }}
        >
          {/* Header */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", padding: "16px 20px",
            borderBottom: "1px solid rgba(124,58,237,0.15)",
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Bebas Neue',sans-serif",
                fontSize: 24, letterSpacing: 2, color: "#fff",
              }}>{movie.title}</h3>
              <p style={{
                color: "#a855f7", fontSize: 12,
                fontFamily: "'Outfit',sans-serif",
              }}>Official Trailer</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                background: "rgba(239,68,68,0.2)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#ef4444", width: 36, height: 36,
                borderRadius: "50%", cursor: "pointer",
                fontSize: 16, display: "flex",
                alignItems: "center", justifyContent: "center",
              }}
            >✕</motion.button>
          </div>

          {/* Video */}
          {trailerUrl ? (
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe
                src={`${trailerUrl}?autoplay=1&rel=0`}
                title={`${movie.title} Trailer`}
                style={{
                  position: "absolute", top: 0, left: 0,
                  width: "100%", height: "100%",
                  border: "none",
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div style={{
              height: 400, display: "flex",
              flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Outfit',sans-serif",
            }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
              <p>Trailer not available for "{movie.title}"</p>
            </div>
          )}

          {/* Footer */}
          <div style={{
            padding: "12px 20px",
            display: "flex", gap: 12,
            borderTop: "1px solid rgba(124,58,237,0.15)",
          }}>
            <span style={{
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.3)",
              color: "#f59e0b", padding: "4px 10px",
              borderRadius: 4, fontSize: 12,
              fontFamily: "'Outfit',sans-serif", fontWeight: 700,
            }}>★ {movie.rating}</span>
            <span style={{
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.3)",
              color: "#a855f7", padding: "4px 10px",
              borderRadius: 4, fontSize: 12,
              fontFamily: "'Outfit',sans-serif",
            }}>{movie.genre}</span>
            <span style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 12, fontFamily: "'Outfit',sans-serif",
              padding: "4px 0",
            }}>{movie.year}</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}