import React, { useState } from "react";
import { motion } from "framer-motion";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: "relative",
        width: "100%", maxWidth: 500,
      }}
    >
      <span style={{
        position: "absolute", left: 14, top: "50%",
        transform: "translateY(-50%)",
        fontSize: 16, opacity: 0.5,
      }}>🔍</span>
      <input
        value={query}
        onChange={handleSearch}
        placeholder="Search movies, series..."
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(124,58,237,0.3)",
          borderRadius: 50,
          padding: "12px 20px 12px 42px",
          color: "#fff",
          fontFamily: "'Outfit',sans-serif",
          fontSize: 14,
          outline: "none",
          transition: "border 0.2s",
          boxSizing: "border-box",
        }}
        onFocus={e => e.target.style.borderColor = "#a855f7"}
        onBlur={e => e.target.style.borderColor = "rgba(124,58,237,0.3)"}
      />
    </motion.div>
  );
}