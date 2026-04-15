"use client";
import React, { useState, useEffect } from "react";
import { PlusCircle, Trash2, BookMarked, ExternalLink } from "lucide-react";

interface ModulElkom {
  id: string;
  title: string;
  description: string;
  driveUrl: string;
  semester: string;
  createdAt: string;
}

const STORAGE_KEY = "elkom_modul_drive";

export default function AdminModulElkom() {
  const [items, setItems] = useState<ModulElkom[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", driveUrl: "", semester: "" });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) { try { setItems(JSON.parse(stored)); } catch {} }
  }, []);

  const save = (newItems: ModulElkom[]) => {
    setItems(newItems);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    save([...items, { id: Date.now().toString(), ...form, createdAt: new Date().toISOString() }]);
    setForm({ title: "", description: "", driveUrl: "", semester: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Hapus modul ini?")) return;
    save(items.filter(i => i.id !== id));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "0.25rem" }}>Kelola Modul Elkom</h1>
          <p style={{ color: "var(--text-secondary)" }}>Tambahkan link Google Drive modul praktikum Elkom Lab</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}
        >
          <PlusCircle size={18} /> {showForm ? "Batal" : "Tambah Modul"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "var(--bg-surface)", padding: "1.5rem", borderRadius: "12px", border: "1px solid var(--border-subtle)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem", fontWeight: 700 }}>Tambah Modul Baru</h3>
          <form onSubmit={handleCreate} style={{ display: "grid", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <input
                required placeholder="Judul Modul (contoh: Modul Elektronika Analog)"
                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
              />
              <input
                placeholder="Semester (contoh: Genap 2024/2025)"
                value={form.semester} onChange={e => setForm({ ...form, semester: e.target.value })}
                style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)" }}
              />
            </div>
            <textarea
              placeholder="Deskripsi singkat modul"
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              rows={2}
              style={{ padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", resize: "vertical" }}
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
              Simpan Modul
            </button>
          </form>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
        {items.length === 0 ? (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "3rem", color: "var(--text-muted)", background: "var(--bg-surface)", borderRadius: "12px", border: "1px solid var(--border-subtle)" }}>
            <BookMarked size={36} style={{ display: "block", margin: "0 auto 0.75rem" }} />
            Belum ada modul. Gunakan tombol di atas untuk menambahkan.
          </div>
        ) : items.map(item => (
          <div key={item.id} className="card" style={{ position: "relative" }}>
            <button
              onClick={() => handleDelete(item.id)}
              style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "none", borderRadius: "6px", padding: "0.35rem", cursor: "pointer", display: "flex" }}
            >
              <Trash2 size={14} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <div style={{ background: "rgba(139,16,16,0.1)", borderRadius: "8px", padding: "0.5rem", color: "var(--brand)", display: "flex" }}>
                <BookMarked size={20} />
              </div>
              <div>
                {item.semester && <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", display: "block" }}>{item.semester}</span>}
                <h3 style={{ fontWeight: 700, fontSize: "0.95rem" }}>{item.title}</h3>
              </div>
            </div>
            {item.description && <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "1rem", lineHeight: 1.5 }}>{item.description}</p>}
            <a
              href={item.driveUrl} target="_blank" rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", width: "100%", justifyContent: "center" }}
            >
              <ExternalLink size={14} /> Buka Google Drive
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
