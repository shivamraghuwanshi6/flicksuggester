import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Landing({ onEnter }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      o: Math.random() * 0.5 + 0.2,
    }));

    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168,85,247,${p.o})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      frame = requestAnimationFrame(draw);
    };
    draw();

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    setTimeout(() => setReady(true), 300);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleEnter = () => {
    setClicking(true);
    setTimeout(() => onEnter(), 1000);
  };

  return (
    <div style={{
      width: "100vw", height: "100vh",
      background: "radial-gradient(ellipse at center, #1a0a2e 0%, #0a0a0f 70%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", position: "relative", cursor: "none",
    }}>
      {/* Particles */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 0 }} />

      {/* Glow orbs */}
      <div style={{
        position: "absolute", width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 0,
      }} />

      {/* Main content */}
      <AnimatePresence>
        {ready && !clicking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.8 }}
            style={{ position: "relative", zIndex: 2, textAlign: "center" }}
          >
            {/* 3D Title */}
            <motion.div
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ perspective: 1000 }}
            >
              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(60px, 12vw, 140px)",
                letterSpacing: "8px",
                lineHeight: 1,
                background: "linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #7c3aed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "none",
                filter: "drop-shadow(0 0 40px rgba(168,85,247,0.5))",
                transformStyle: "preserve-3d",
              }}>
                FLICK
              </h1>
              <motion.h1
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(60px, 12vw, 140px)",
                  letterSpacing: "8px",
                  lineHeight: 1,
                  background: "linear-gradient(135deg, #a855f7 0%, #7c3aed 50%, #4f46e5 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 40px rgba(124,58,237,0.8))",
                }}
              >
                SUGGESTER
              </motion.h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 18,
                letterSpacing: 4,
                marginTop: 16,
                fontFamily: "'Outfit', sans-serif",
                textTransform: "uppercase",
              }}
            >
              Your Cinema Universe
            </motion.p>

            {/* Animated line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              style={{
                height: 2, width: 200, margin: "24px auto",
                background: "linear-gradient(to right, transparent, #a855f7, transparent)",
              }}
            />

            {/* Enter button */}
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEnter}
              style={{
                marginTop: 8,
                padding: "16px 48px",
                fontSize: 16,
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                letterSpacing: 3,
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                border: "none",
                borderRadius: 50,
                color: "#fff",
                cursor: "pointer",
                boxShadow: "0 0 30px rgba(124,58,237,0.5), 0 0 60px rgba(124,58,237,0.2)",
                textTransform: "uppercase",
              }}
            >
              Enter Universe
            </motion.button>

            {/* Floating tags */}
            {["🎬 Movies", "📺 Series", "⭐ Reviews", "🤖 AI Picks"].map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, -8, 0] }}
                transition={{
                  opacity: { delay: 1.5 + i * 0.1 },
                  y: { delay: 1.5 + i * 0.1, duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" }
                }}
                style={{
                  display: "inline-block",
                  margin: "16px 8px 0",
                  padding: "6px 16px",
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.3)",
                  borderRadius: 20,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.7)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {tag}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click flash */}
      <AnimatePresence>
        {clicking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              position: "fixed", inset: 0, zIndex: 99,
              background: "radial-gradient(circle, #a855f7, #0a0a0f)",
            }}
          />
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
      `}</style>
    </div>
  );
}