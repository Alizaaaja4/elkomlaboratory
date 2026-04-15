"use client";
import React, { useEffect, useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";

export default function AdminAgenda() {
  const [agendas, setAgendas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "", description: "", category: "recruitment", date: "", status: "Upcoming"
  });

  useEffect(() => {
    fetch(`/api/agenda`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setAgendas(data);
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus agenda ini?")) return;
    const res = await fetch(`/api/agenda?id=${id}`, { method: "DELETE" });
    if (res.ok) setAgendas(agendas.filter(m => m.id !== id));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Format ISO Date
    const isoDate = new Date(formData.date).toISOString();
    const dataToSubmit = { ...formData, date: isoDate };

    const res = await fetch("/api/agenda", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSubmit),
    });
    if (res.ok) {
      const newItem = await res.json();
      setAgendas([...agendas, newItem].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
      setShowForm(false);
      setFormData({ title: "", description: "", category: "recruitment", date: "", status: "Upcoming" });
    } else {
      alert("Gagal menambahkan");
    }
  };

  if (loading) return <div>Memuat data...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Agenda Kegiatan</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manajemen rekrutmen, seminar, kunjungan, dll</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <PlusCircle size={18} /> {showForm ? "Batal" : "Tambah Agenda"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Tambah Agenda Baru</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
            <input type="text" placeholder="Nama / Judul Kegiatan" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <textarea placeholder="Deskripsi Singkat" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", minHeight: "80px", resize: "vertical" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}>
                <option value="recruitment">Recruitment</option>
                <option value="company_visit">Company Visit</option>
                <option value="kunjungan">Kunjungan Eksternal</option>
                <option value="study_group">Study Group</option>
              </select>
              <input type="datetime-local" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}>
                <option value="Upcoming">Upcoming (Berlaku)</option>
                <option value="Selesai">Selesai / Terlewat</option>
              </select>
            </div>
            
            <button type="submit" style={{ padding: "0.75rem", background: "var(--text-primary)", color: "var(--bg-base)", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", marginTop: "0.5rem" }}>
              Simpan Agenda
            </button>
          </form>
        </div>
      )}

      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "8px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-subtle)" }}>
            <tr>
              <th style={{ padding: "1rem" }}>Kegiatan</th>
              <th style={{ padding: "1rem" }}>Kategori</th>
              <th style={{ padding: "1rem" }}>Waktu</th>
              <th style={{ padding: "1rem" }}>Status</th>
              <th style={{ padding: "1rem", textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {agendas.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Belum ada data agenda.</td></tr>
            ) : agendas.map((m) => {
              const d = new Date(m.date);
              return (
                <tr key={m.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "1rem" }}>
                    <div style={{ fontWeight: 600 }}>{m.title}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{m.description.substring(0,50)}...</div>
                  </td>
                  <td style={{ padding: "1rem", textTransform: "capitalize", fontSize: "0.85rem" }}>{m.category.replace("_", " ")}</td>
                  <td style={{ padding: "1rem", fontSize: "0.85rem" }}>
                    {d.toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})} <br/>
                    {d.toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <span style={{ padding: "0.25rem 0.75rem", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 600, background: m.status === 'Upcoming' ? "rgba(16, 185, 129, 0.1)" : "rgba(107, 114, 128, 0.1)", color: m.status === 'Upcoming' ? "#10b981" : "#6b7280" }}>
                      {m.status}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", textAlign: "right" }}>
                    <button onClick={() => handleDelete(m.id)} style={{ padding: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "none", borderRadius: "6px", cursor: "pointer" }}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
