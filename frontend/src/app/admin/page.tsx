"use client";
import React from "react";
import { Users, BookOpen, Trophy } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Dashboard Overview</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
        Selamat datang di Sistem Informasi Manajemen Elkom Laboratory.
      </p>

      {/* Simple Stats Non-Card Box */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(3, 1fr)", 
        border: "1px solid var(--border-subtle)", 
        background: "var(--bg-surface)",
        borderRadius: "8px",
        marginBottom: "2.5rem"
      }}>
        <div style={{ padding: "1.5rem", borderRight: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ padding: "0.75rem", background: "rgba(139,16,16,0.1)", borderRadius: "8px", color: "var(--brand)" }}>
            <Users size={24} />
          </div>
          <div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>Total Anggota</p>
            <h3 style={{ fontSize: "1.5rem", margin: 0 }}>45</h3>
          </div>
        </div>
        <div style={{ padding: "1.5rem", borderRight: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ padding: "0.75rem", background: "rgba(139,16,16,0.1)", borderRadius: "8px", color: "var(--brand)" }}>
            <BookOpen size={24} />
          </div>
          <div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>Publikasi</p>
            <h3 style={{ fontSize: "1.5rem", margin: 0 }}>24</h3>
          </div>
        </div>
        <div style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ padding: "0.75rem", background: "rgba(139,16,16,0.1)", borderRadius: "8px", color: "var(--brand)" }}>
            <Trophy size={24} />
          </div>
          <div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>Prestasi</p>
            <h3 style={{ fontSize: "1.5rem", margin: 0 }}>18</h3>
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "1rem" }}>Aktivitas Sistem Terakhir</h3>
      <div className="table-container">
        <table className="table" style={{ background: "var(--bg-surface)" }}>
          <thead>
            <tr>
              <th>Aktivitas</th>
              <th>Admin</th>
              <th>Tanggal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Memperbarui Data Publikasi Metasurface</td>
              <td>Admin Utama</td>
              <td>Hari ini, 10:45</td>
              <td><span className="badge badge-success">Sukses</span></td>
            </tr>
            <tr>
              <td>Menambah Agenda Recruitment</td>
              <td>Admin Utama</td>
              <td>Kemarin, 14:20</td>
              <td><span className="badge badge-success">Sukses</span></td>
            </tr>
            <tr>
              <td>Login Gagal (Password Salah)</td>
              <td>Unknown</td>
              <td>Kemarin, 02:15</td>
              <td><span className="badge badge-warning">Peringatan</span></td>
            </tr>
            <tr>
              <td>Validasi Sertifikat Prestasi</td>
              <td>Admin Riko</td>
              <td>12 Apr 2026</td>
              <td><span className="badge badge-success">Sukses</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
