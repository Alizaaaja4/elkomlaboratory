"use client";
import React, { useEffect, useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

export default function AdminPrestasi() {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "", competition: "", award: "", team_members: "", year: new Date().getFullYear()
  });

  useEffect(() => {
    fetch(`/api/prestasi`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setAchievements(data);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus lomba ini?")) return;
    const res = await fetch(`/api/prestasi?id=${id}`, { method: "DELETE" });
    if (res.ok) setAchievements(achievements.filter(m => m.id !== id));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      team_members: formData.team_members.split(",").map(s => s.trim())
    };

    const res = await fetch("/api/prestasi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSubmit),
    });
    if (res.ok) {
      const newItem = await res.json();
      setAchievements([newItem, ...achievements]);
      setShowForm(false);
      setFormData({ title: "", competition: "", award: "", team_members: "", year: new Date().getFullYear() });
    } else {
      alert("Gagal menambahkan");
    }
  };

  if (loading) return <div>Memuat data...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Prestasi</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manajemen achievement dan kejuaraan</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <PlusCircle size={18} /> {showForm ? "Batal" : "Tambah Prestasi"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Tambah Prestasi</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
            <input type="text" placeholder="Judul / Nama Karya" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input type="text" placeholder="Nama Kompetisi (Contoh: Gemastik)" required value={formData.competition} onChange={e => setFormData({...formData, competition: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
              <input type="text" placeholder="Penghargaan (Contoh: Juara 1)" required value={formData.award} onChange={e => setFormData({...formData, award: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem" }}>
              <input type="text" placeholder="Nama Tim (Pisahkan dengan koma)" required value={formData.team_members} onChange={e => setFormData({...formData, team_members: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
              <input type="number" placeholder="Tahun" required value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            </div>
            <button type="submit" style={{ padding: "0.75rem", background: "var(--text-primary)", color: "var(--bg-base)", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginTop: "0.5rem" }}>
              Simpan Data
            </button>
          </form>
        </div>
      )}

      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "8px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-subtle)" }}>
            <tr>
              <th style={{ padding: "1rem" }}>Kompetisi & Judul</th>
              <th style={{ padding: "1rem" }}>Penghargaan</th>
              <th style={{ padding: "1rem" }}>Tim</th>
              <th style={{ padding: "1rem", textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {achievements.length === 0 ? (
              <tr><td colSpan={4} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Belum ada data prestasi.</td></tr>
            ) : achievements.map((m) => (
              <tr key={m.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "1rem" }}>
                  <div style={{ fontWeight: 600 }}>{m.title}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{m.competition} ({m.year})</div>
                </td>
                <td style={{ padding: "1rem" }}>{m.award}</td>
                <td style={{ padding: "1rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                  {m.team_members.join(", ")}
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <button onClick={() => handleDelete(m.id)} style={{ padding: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "none", borderRadius: "6px", cursor: "pointer" }}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
