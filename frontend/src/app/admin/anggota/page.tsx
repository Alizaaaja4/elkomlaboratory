"use client";
import React, { useEffect, useState } from "react";
import { UserPlus, Trash2 } from "lucide-react";

export default function AdminAnggota() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "", nim: "", role: "anggota", division: "riset", batch_year: 2024, degree: "S1"
  });

  useEffect(() => {
    const auth = localStorage.getItem("elkom_admin_auth");
    setRole(auth);
    let divisionFilter = "all";
    if (auth === "admin_riset") divisionFilter = "riset";
    if (auth === "admin_praktikum") divisionFilter = "praktikum";

    fetch(`/api/anggota?division=${divisionFilter}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setMembers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus anggota ini?")) return;
    const res = await fetch(`/api/anggota?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    // Force division based on admin role
    const dataToSubmit = { ...formData };
    if (role === "admin_riset") dataToSubmit.division = "riset";
    if (role === "admin_praktikum") dataToSubmit.division = "praktikum";

    const res = await fetch("/api/anggota", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSubmit),
    });
    if (res.ok) {
      const newMember = await res.json();
      setMembers([newMember, ...members]);
      setShowForm(false);
      setFormData({ name: "", nim: "", role: "anggota", division: "riset", batch_year: 2024, degree: "S1" });
    } else {
      alert("Gagal menambahkan anggota");
    }
  };

  if (loading) return <div>Memuat data...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Anggota</h1>
          <p style={{ color: "var(--text-secondary)" }}>Manajemen data anggota lab berdasar divisi</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <UserPlus size={18} /> {showForm ? "Batal" : "Tambah Anggota"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>Tambah Anggota Baru</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <input type="text" placeholder="Nama Lengkap" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <input type="text" placeholder="NIM" required value={formData.nim} onChange={e => setFormData({...formData, nim: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}>
              <option value="koor">Koordinator</option>
              <option value="wakil_koor">Wakil Koordinator</option>
              <option value="anggota">Anggota</option>
            </select>
            <input type="number" placeholder="Angkatan (Contoh: 2024)" required value={formData.batch_year} onChange={e => setFormData({...formData, batch_year: parseInt(e.target.value)})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }} />
            
            {role === "admin_master" && (
              <select value={formData.division} onChange={e => setFormData({...formData, division: e.target.value})} style={{ padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}>
                <option value="riset">Riset</option>
                <option value="praktikum">Praktikum</option>
              </select>
            )}
            
            <button type="submit" style={{ gridColumn: role === "admin_master" ? "span 1" : "span 2", padding: "0.75rem", background: "var(--text-primary)", color: "var(--bg-base)", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              Simpan
            </button>
          </form>
        </div>
      )}

      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "8px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-subtle)" }}>
            <tr>
              <th style={{ padding: "1rem" }}>Nama / NIM</th>
              <th style={{ padding: "1rem" }}>Divisi</th>
              <th style={{ padding: "1rem" }}>Role</th>
              <th style={{ padding: "1rem" }}>Angkatan</th>
              <th style={{ padding: "1rem", textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>Belum ada data anggota.</td></tr>
            ) : members.map((m) => (
              <tr key={m.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "1rem" }}>
                  <div style={{ fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{m.nim}</div>
                </td>
                <td style={{ padding: "1rem", textTransform: "capitalize" }}>{m.division}</td>
                <td style={{ padding: "1rem", textTransform: "capitalize" }}>{m.role.replace("_", " ")}</td>
                <td style={{ padding: "1rem" }}>{m.batch_year}</td>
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
