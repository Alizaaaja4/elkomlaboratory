"use client";
import React, { useEffect, useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

export default function AdminPublikasi() {
  const [publications, setPublications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "", authors: "", journal: "", doi_url: "", division: "lpwan", year: new Date().getFullYear()
  });

  useEffect(() => {
    fetch(`/api/publikasi`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setPublications(data);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus publikasi ini?")) return;
    const res = await fetch(`/api/publikasi?id=${id}`, { method: "DELETE" });
    if (res.ok) setPublications(publications.filter(m => m.id !== id));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = {
      ...formData,
      authors: formData.authors.split(",").map(s => s.trim())
    };

    const res = await fetch("/api/publikasi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSubmit),
    });
    if (res.ok) {
      const newItem = await res.json();
      setPublications([newItem, ...publications]);
      setShowForm(false);
      setFormData({ title: "", authors: "", journal: "", doi_url: "", division: "lpwan", year: new Date().getFullYear() });
    } else {
      alert("Gagal menambahkan");
    }
  };

  if (loading) return <div>Memuat data...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Publikasi</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manajemen paper dan riset / jurnal</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <PlusCircle size={18} /> {showForm ? "Batal" : "Tambah Publikasi"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Tambah Jurnal / Paper Baru</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
            <input type="text" placeholder="Judul Publikasi" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <input type="text" placeholder="Penulis (Koma untuk beberapa penulis)" required value={formData.authors} onChange={e => setFormData({...formData, authors: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input type="text" placeholder="Nama Jurnal / Konferensi" required value={formData.journal} onChange={e => setFormData({...formData, journal: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
              <input type="text" placeholder="Link DOI (Opsional)" value={formData.doi_url} onChange={e => setFormData({...formData, doi_url: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <select value={formData.division} onChange={e => setFormData({...formData, division: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}>
                <option value="lpwan">Riset LPWAN</option>
                <option value="metasurface_biomedical">Metasurface - Biomedical</option>
                <option value="metasurface_automotive">Metasurface - Automotive</option>
              </select>
              <input type="number" placeholder="Tahun Terbit" required value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            </div>
            <button type="submit" style={{ padding: "0.75rem", background: "var(--text-primary)", color: "var(--bg-base)", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginTop: "0.5rem" }}>
              Simpan Publikasi
            </button>
          </form>
        </div>
      )}

      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "8px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-subtle)" }}>
            <tr>
              <th style={{ padding: "1rem" }}>Judul & Penulis</th>
              <th style={{ padding: "1rem" }}>Jurnal</th>
              <th style={{ padding: "1rem" }}>Topik Riset</th>
              <th style={{ padding: "1rem", textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {publications.length === 0 ? (
              <tr><td colSpan={4} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Belum ada data publikasi.</td></tr>
            ) : publications.map((m) => (
              <tr key={m.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "1rem" }}>
                  <div style={{ fontWeight: 600 }}>{m.title}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{m.authors.join(", ")}</div>
                </td>
                <td style={{ padding: "1rem" }}>
                   <div>{m.journal}</div>
                   {m.doi_url && <a href={m.doi_url} target="_blank" style={{ fontSize: "0.85rem", color: "var(--brand-light)" }}>Link DOI</a>}
                </td>
                <td style={{ padding: "1rem", fontSize: "0.85rem", textTransform: "capitalize" }}>
                  {m.division.replace("_", " ")}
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
