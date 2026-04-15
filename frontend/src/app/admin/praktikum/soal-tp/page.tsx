"use client";
import React, { useState, useEffect } from "react";
import { PlusCircle, Trash2, FileText, ExternalLink } from "lucide-react";

interface SoalTP {
  id: string;
  course: string;
  title: string;
  semester: string;
  driveUrl: string;
  createdAt: string;
}

const STORAGE_KEY = "elkom_soal_tp";

export default function AdminSoalTP() {
  const [items, setItems] = useState<SoalTP[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ course: "", title: "", semester: "", driveUrl: "" });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) { try { setItems(JSON.parse(stored)); } catch {} }
  }, []);

  const save = (newItems: SoalTP[]) => {
    setItems(newItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    save([...items, { id: Date.now().toString(), ...form, createdAt: new Date().toISOString() }]);
    setForm({ course: "", title: "", semester: "", driveUrl: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Hapus soal TP ini?")) return;
    save(items.filter(i => i.id !== id));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Soal TP</h1>
          <p style={{ color: "var(--text-secondary)" }}>Tambahkan link Google Drive soal Tugas Pendahuluan per mata praktikum</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <PlusCircle size={18} /> {showForm ? "Batal" : "Tambah Soal TP"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "12px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem", fontWeight: 700 }}>Tambah Soal TP Baru</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input
                required placeholder="Nama Mata Praktikum (contoh: Dasar Elektronika)"
                value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}
                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
              />
              <input
                required placeholder="Semester (contoh: Genap 2024/2025)"
                value={form.semester} onChange={e => setForm({ ...form, semester: e.target.value })}
                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
              />
            </div>
            <input
              required placeholder="Judul / Keterangan Soal TP"
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
            />
            <input
              required placeholder="Link Google Drive (https://drive.google.com/...)"
              value={form.driveUrl} onChange={e => setForm({ ...form, driveUrl: e.target.value })}
              type="url"
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
            />
            <button
              type="submit"
              style={{ padding: "0.75rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 700, cursor: "pointer" }}
            >
              Simpan Soal TP
            </button>
          </form>
        </div>
      )}

      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", borderRadius: "12px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid var(--border-subtle)" }}>
            <tr>
              <th style={{ padding: "1rem" }}>Mata Praktikum</th>
              <th style={{ padding: "1rem" }}>Judul Soal</th>
              <th style={{ padding: "1rem" }}>Semester</th>
              <th style={{ padding: "1rem" }}>Link Drive</th>
              <th style={{ padding: "1rem", textAlign: "right" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>
                <FileText size={32} style={{ display: "block", margin: "0 auto 0.5rem" }} />
                Belum ada soal TP. Gunakan tombol di atas untuk menambahkan.
              </td></tr>
            ) : items.map(item => (
              <tr key={item.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "1rem", fontWeight: 600 }}>{item.course}</td>
                <td style={{ padding: "1rem", color: "var(--text-secondary)" }}>{item.title}</td>
                <td style={{ padding: "1rem", fontSize: "0.85rem" }}>{item.semester}</td>
                <td style={{ padding: "1rem" }}>
                  <a href={item.driveUrl} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", color: "var(--brand)", fontSize: "0.85rem", fontWeight: 600 }}>
                    <ExternalLink size={13} /> Buka Drive
                  </a>
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <button onClick={() => handleDelete(item.id)}
                    style={{ padding: "0.5rem", background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "none", borderRadius: "6px", cursor: "pointer" }}>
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
