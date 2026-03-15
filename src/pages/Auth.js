import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { login, register } from "../api";

export default function Auth({ onLogin }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        // Login
        const res = await login(form);
        onLogin(res.data.user, res.data.token);
        navigate("/home");
      } else {
        // Register
        const res = await register(form);
        onLogin(res.data.user, res.data.token);
        navigate("/home");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Outfit', sans-serif",
    }}>
      {/* Background decoration */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "radial-gradient(circle at 30% 50%, rgba(124,58,237,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(168,85,247,0.15) 0%, transparent 50%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "90%",
          maxWidth: 420,
          background: "rgba(18,18,26,0.95)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: 24,
          padding: 40,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.1)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🍿</div>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 32,
            letterSpacing: 2,
            background: "linear-gradient(135deg, #fff, #a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
          }}>FLICKSUGGESTER</h1>
          <p style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 13,
            marginTop: 8,
          }}>
            {isLogin ? "Welcome back!" : "Create your account"}
          </p>
        </div>

        {/* Error message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "rgba(239,68,68,0.15)",
              border: "1px solid rgba(239,68,68,0.3)",
              color: "#ef4444",
              padding: "12px 16px",
              borderRadius: 8,
              marginBottom: 20,
              fontSize: 13,
              textAlign: "center",
            }}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required={!isLogin}
                style={inputStyle}
              />
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              style={inputStyle}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              background: loading
                ? "rgba(124,58,237,0.4)"
                : "linear-gradient(135deg, #7c3aed, #a855f7)",
              border: "none",
              color: "#fff",
              padding: "14px",
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "'Outfit', sans-serif",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
              marginBottom: 16,
            }}
          >
            {loading ? "Please wait..." : (isLogin ? "Sign In" : "Create Account")}
          </motion.button>
        </form>

        {/* Toggle between login and register */}
        <div style={{ textAlign: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setForm({ email: "", password: "", name: "" });
            }}
            style={{
              background: "none",
              border: "none",
              color: "#a855f7",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            {isLogin ? "Create one" : "Sign in"}
          </button>
        </div>

        {/* Demo credentials */}
        <div style={{
          marginTop: 24,
          padding: "16px",
          background: "rgba(124,58,237,0.1)",
          border: "1px solid rgba(124,58,237,0.2)",
          borderRadius: 8,
          fontSize: 12,
          color: "rgba(255,255,255,0.5)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <span style={{ color: "#a855f7" }}>✨</span>
            <span style={{ fontWeight: 500 }}>Demo Credentials</span>
          </div>
          <div>Email: <span style={{ color: "#a855f7" }}>test@example.com</span></div>
          <div>Password: <span style={{ color: "#a855f7" }}>password123</span></div>
        </div>
      </motion.div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&display=swap');
        input:focus { outline: none; border-color: #a855f7 !important; }
        input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: 11,
  color: "rgba(255,255,255,0.5)",
  marginBottom: 6,
  textTransform: "uppercase",
  letterSpacing: 1,
  fontFamily: "'Outfit', sans-serif",
};

const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(124,58,237,0.2)",
  color: "#fff",
  fontFamily: "'Outfit', sans-serif",
  fontSize: 14,
  padding: "12px 14px",
  borderRadius: 8,
  boxSizing: "border-box",
  transition: "border 0.2s",
};