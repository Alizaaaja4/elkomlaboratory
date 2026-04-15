"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Tv, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/lib/data";

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname && pathname.startsWith("/admin")) return null;

  return (
    <footer style={{
      background: "var(--bg-surface)",
      borderTop: "1px solid var(--border-subtle)",
      padding: "2.5rem 0 1.5rem",
    }}>
      <div className="container">
        {/* Main content */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "1.25rem",
        }}>
          {/* Logo */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
            <div style={{
              fontSize: "1.3rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              background: "linear-gradient(135deg, #c70b0b, #FF2A2A)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              ELKOM LAB
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 500, letterSpacing: "0.05em" }}>
              Laboratorium Elektronika Komunikasi
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 500 }}>
              Telkom University Bandung
            </div>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <span style={{
              padding: "0.2rem 0.75rem",
              background: "rgba(139,16,16,0.08)",
              border: "1px solid rgba(139,16,16,0.2)",
              borderRadius: "999px",
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--brand)",
              letterSpacing: "0.04em"
            }}>#RANGERS</span>
            <span style={{
              padding: "0.2rem 0.75rem",
              background: "rgba(139,16,16,0.08)",
              border: "1px solid rgba(139,16,16,0.2)",
              borderRadius: "999px",
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--brand)",
              letterSpacing: "0.04em"
            }}>#AmplifyTheFuture</span>
          </div>

          {/* Social links */}
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={SITE_INFO.instagram} target="_blank" rel="noopener noreferrer"
              style={socialStyle} aria-label="Instagram">
              <Camera size={16} />
            </a>
            <a href={SITE_INFO.youtube} target="_blank" rel="noopener noreferrer"
              style={socialStyle} aria-label="YouTube">
              <Tv size={16} />
            </a>
            <a href={`mailto:${SITE_INFO.email}`}
              style={socialStyle} aria-label="Email">
              <Mail size={16} />
            </a>
          </div>

          {/* Location + contact */}
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <MapPin size={13} /> {SITE_INFO.location}
            </span>
            <a href={`mailto:${SITE_INFO.email}`} style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--text-muted)", textDecoration: "none" }}>
              <Mail size={13} /> {SITE_INFO.email}
            </a>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
              <MessageCircle size={13} /> LINE: {SITE_INFO.line}
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: "2rem",
          paddingTop: "1rem",
          borderTop: "1px solid var(--border-subtle)",
          textAlign: "center",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
        }}>
          © {year} Laboratorium Elektronika Komunikasi · Jurusan Teknik Telekomunikasi · Telkom University Bandung
        </div>
      </div>
    </footer>
  );
}

const socialStyle: React.CSSProperties = {
  width: "34px",
  height: "34px",
  borderRadius: "8px",
  background: "rgba(139,16,16,0.08)",
  border: "1px solid rgba(139,16,16,0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--brand)",
  textDecoration: "none",
  transition: "all 0.2s ease",
};
