"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Shield } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    const count = 80;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.15,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 16, 16, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 16, 16, ${p.opacity})`;
        ctx.fill();

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      // Sine wave effect at bottom
      ctx.beginPath();
      const time = Date.now() / 1500;
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height * 0.85 + Math.sin(x * 0.012 + time) * 20 + Math.sin(x * 0.025 + time * 0.7) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(139, 16, 16, 0.08)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height * 0.9 + Math.sin(x * 0.01 + time * 1.2) * 15 + Math.sin(x * 0.022 + time * 0.5) * 10;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(139, 16, 16, 0.05)";
      ctx.lineWidth = 2;
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (username === "riset" && password === "admin") {
      setLoading(true);
      setTimeout(() => { localStorage.setItem("elkom_admin_auth", "admin_riset"); router.push("/admin"); }, 1000);
    } else if (username === "praktikum" && password === "admin") {
      setLoading(true);
      setTimeout(() => { localStorage.setItem("elkom_admin_auth", "admin_praktikum"); router.push("/admin"); }, 1000);
    } else if (username === "admin" && password === "admin") {
      setLoading(true);
      setTimeout(() => { localStorage.setItem("elkom_admin_auth", "admin_master"); router.push("/admin"); }, 1000);
    } else {
      setError("Username atau password salah.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-base)", padding: "1.5rem", position: "relative", overflow: "hidden" }}>
      {/* Animated background */}
      <ParticleCanvas />

      {/* Glow blobs */}
      <div style={{
        position: "fixed", width: "400px", height: "400px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(139,16,16,0.12) 0%, transparent 70%)",
        top: "10%", left: "5%", zIndex: 0, pointerEvents: "none",
        animation: "blob1 8s ease-in-out infinite alternate"
      }} />
      <div style={{
        position: "fixed", width: "350px", height: "350px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(139,16,16,0.08) 0%, transparent 70%)",
        bottom: "10%", right: "5%", zIndex: 0, pointerEvents: "none",
        animation: "blob2 10s ease-in-out infinite alternate"
      }} />

      <style>{`
        @keyframes blob1 {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(60px, 40px) scale(1.15); }
        }
        @keyframes blob2 {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(-40px, -60px) scale(1.1); }
        }
      `}</style>

      {/* Login Card */}
      <div style={{
        width: "100%", maxWidth: "420px", position: "relative", zIndex: 1,
        background: "var(--bg-surface)",
        border: "1px solid var(--border-card)",
        borderRadius: "20px",
        padding: "2.5rem 2rem",
        boxShadow: "0 24px 64px rgba(0,0,0,0.25), 0 0 0 1px rgba(139,16,16,0.1)",
        backdropFilter: "blur(20px)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ display: "inline-flex", padding: "1rem", background: "rgba(139, 16, 16, 0.12)", borderRadius: "50%", color: "var(--brand)", marginBottom: "1rem", boxShadow: "0 0 30px rgba(139,16,16,0.2)" }}>
            <Shield size={32} />
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, margin: 0 }}>Admin Access</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
            Elkom Lab · Rangers Panel
          </p>
        </div>

        {error && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem", background: "rgba(139, 16, 16, 0.1)", color: "var(--brand-light)", border: "1px solid rgba(139, 16, 16, 0.3)", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "1.25rem" }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--text-secondary)" }}>
              Username
            </label>
            <div style={{ position: "relative" }}>
              <User size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 2.8rem", background: "var(--bg-base)", border: "1px solid var(--border-subtle)", borderRadius: "10px", color: "var(--text-primary)", outline: "none", transition: "border-color 0.2s", fontSize: "0.95rem" }}
                placeholder="Masukkan username"
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.5rem", color: "var(--text-secondary)" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <Lock size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 2.8rem", background: "var(--bg-base)", border: "1px solid var(--border-subtle)", borderRadius: "10px", color: "var(--text-primary)", outline: "none", fontSize: "0.95rem" }}
                placeholder="Masukkan password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem",
              background: loading ? "rgba(139,16,16,0.5)" : "var(--brand)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "0.95rem",
              transition: "all 0.2s",
              boxShadow: "0 4px 20px rgba(139,16,16,0.3)"
            }}
          >
            {loading ? "Memproses…" : "Masuk"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "1.5rem" }}>
          🔒 Akses dilindungi — hanya untuk Rangers Elkom
        </p>
      </div>
    </div>
  );
}
