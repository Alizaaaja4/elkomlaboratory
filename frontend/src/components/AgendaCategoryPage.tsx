"use client";
import { useState, useEffect } from "react";
import {
  Calendar, Plus, Trash2, X, FileText, User, Hash,
  Phone, Link as LinkIcon, Clock, MapPin, Tag
} from "lucide-react";

export interface AgendaItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  location?: string;
  status: "upcoming" | "ongoing" | "completed";
  category: string;
  registrationOpen?: boolean;
}

interface RegistrationForm {
  nama: string;
  nim: string;
  kelas: string;
  linkBerkas: string;
}

interface AgendaCategoryPageProps {
  category: string;
  categoryLabel: string;
  categoryColor: string;
  badgeClass: string;
  description: string;
  icon: React.ReactNode;
  isAdmin?: boolean;
}

const STATUS_BADGE: Record<string, string> = {
  upcoming: "badge-success",
  ongoing: "badge-warning",
  completed: "badge-info",
};
const STATUS_LABEL: Record<string, string> = {
  upcoming: "Upcoming",
  ongoing: "Berlangsung",
  completed: "Selesai",
};

const STORAGE_KEY = (cat: string) => `elkom_agenda_${cat}`;

export default function AgendaCategoryPage({
  category,
  categoryLabel,
  categoryColor,
  badgeClass,
  description,
  icon,
  isAdmin = false,
}: AgendaCategoryPageProps) {
  const [items, setItems] = useState<AgendaItem[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AgendaItem | null>(null);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [regForm, setRegForm] = useState<RegistrationForm>({ nama: "", nim: "", kelas: "", linkBerkas: "" });
  const [regSuccess, setRegSuccess] = useState(false);
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    status: "upcoming" as const,
    registrationOpen: true,
  });

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY(category));
    if (stored) {
      try { setItems(JSON.parse(stored)); } catch {}
    }
  }, [category]);

  const saveItems = (newItems: AgendaItem[]) => {
    setItems(newItems);
    localStorage.setItem(STORAGE_KEY(category), JSON.stringify(newItems));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const item: AgendaItem = {
      id: Date.now().toString(),
      category,
      ...newItem,
    };
    saveItems([...items, item]);
    setShowCreate(false);
    setNewItem({ title: "", description: "", date: "", time: "", location: "", status: "upcoming", registrationOpen: true });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Hapus kegiatan ini?")) return;
    saveItems(items.filter((i) => i.id !== id));
    if (selectedItem?.id === id) setSelectedItem(null);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Save registrations to localStorage
    const key = `elkom_reg_${selectedItem?.id}`;
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push({ ...regForm, registeredAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setShowRegisterForm(false);
      setRegForm({ nama: "", nim: "", kelas: "", linkBerkas: "" });
    }, 2500);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Calendar size={12} /> Agenda
          </span>
          <h1 className="section-title">
            <span className="gradient-text">{categoryLabel}</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>{description}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Header toolbar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className={`badge ${badgeClass}`} style={{ fontSize: "0.85rem", padding: "0.35rem 0.85rem" }}>
                {icon} {categoryLabel}
              </span>
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.4rem" }}>
                {items.length} kegiatan terdaftar
              </p>
            </div>
          </div>



          {/* Cards Grid */}
          {items.length === 0 ? (
            <div className="empty-state">
              <Calendar size={56} />
              <p>Belum ada kegiatan {categoryLabel}.</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Klik tombol &quot;Tambah Kegiatan&quot; untuk menambahkan.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="card"
                  style={{ cursor: "pointer", transition: "all 0.2s" }}
                  onClick={() => setSelectedItem(item)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span className={`badge ${badgeClass}`} style={{ fontSize: "0.72rem" }}>{categoryLabel}</span>
                      <span className={`badge ${STATUS_BADGE[item.status]}`} style={{ fontSize: "0.72rem" }}>{STATUS_LABEL[item.status]}</span>
                    </div>
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem", lineHeight: 1.4 }}>{item.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.5, marginBottom: "1rem" }}>
                    {item.description.slice(0, 100)}{item.description.length > 100 ? "…" : ""}
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
                    {item.date && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <Calendar size={12} />
                        {new Date(item.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      </span>
                    )}
                    {item.time && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <Clock size={12} /> {item.time}
                      </span>
                    )}
                    {item.location && (
                      <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <MapPin size={12} /> {item.location}
                      </span>
                    )}
                  </div>
                  {item.registrationOpen && item.status !== "completed" && (
                    <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <span style={{ fontSize: "0.78rem", color: "#10b981", fontWeight: 600 }}>✓ Pendaftaran Dibuka</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal + Registration */}
      {selectedItem && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 1000, padding: "1rem"
        }}>
          <div style={{
            background: "var(--bg-surface)", borderRadius: "20px",
            padding: "2rem", width: "100%", maxWidth: "580px",
            border: "1px solid var(--border-card)", boxShadow: "var(--shadow-lg)",
            maxHeight: "90vh", overflowY: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <span className={`badge ${badgeClass}`}>{categoryLabel}</span>
                <span className={`badge ${STATUS_BADGE[selectedItem.status]}`}>{STATUS_LABEL[selectedItem.status]}</span>
              </div>
              <button onClick={() => { setSelectedItem(null); setShowRegisterForm(false); setRegSuccess(false); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                <X size={22} />
              </button>
            </div>

            <h2 style={{ fontWeight: 800, fontSize: "1.3rem", marginBottom: "1rem" }}>{selectedItem.title}</h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "1.5rem" }}>{selectedItem.description}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>
              {selectedItem.date && (
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Calendar size={14} />
                  {new Date(selectedItem.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                </span>
              )}
              {selectedItem.time && <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><Clock size={14} /> {selectedItem.time}</span>}
              {selectedItem.location && <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><MapPin size={14} /> {selectedItem.location}</span>}
            </div>

            {selectedItem.registrationOpen && selectedItem.status !== "completed" && !showRegisterForm && !regSuccess && (
              <button
                onClick={() => setShowRegisterForm(true)}
                style={{ width: "100%", padding: "0.875rem", background: "var(--brand)", color: "white", border: "none", borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "0.95rem" }}>
                📝 Daftar Kegiatan Ini
              </button>
            )}

            {regSuccess && (
              <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "10px", padding: "1.25rem", textAlign: "center", color: "#10b981" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✓</div>
                <div style={{ fontWeight: 700 }}>Pendaftaran Berhasil!</div>
                <div style={{ fontSize: "0.85rem", marginTop: "0.3rem", opacity: 0.8 }}>Kami akan menghubungi kamu segera.</div>
              </div>
            )}

            {showRegisterForm && !regSuccess && (
              <div style={{ background: "rgba(139,16,16,0.05)", border: "1px solid rgba(139,16,16,0.15)", borderRadius: "12px", padding: "1.5rem" }}>
                <h4 style={{ fontWeight: 700, marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <FileText size={16} /> Form Lamaran
                </h4>
                <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                  <div style={{ position: "relative" }}>
                    <User size={14} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input required placeholder="Nama Lengkap" value={regForm.nama} onChange={e => setRegForm({ ...regForm, nama: e.target.value })}
                      style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 2.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", fontSize: "0.9rem" }} />
                  </div>
                  <div style={{ position: "relative" }}>
                    <Hash size={14} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input required placeholder="NIM" value={regForm.nim} onChange={e => setRegForm({ ...regForm, nim: e.target.value })}
                      style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 2.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", fontSize: "0.9rem" }} />
                  </div>
                  <div style={{ position: "relative" }}>
                    <Tag size={14} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input required placeholder="Kelas (contoh: TT-45-01)" value={regForm.kelas} onChange={e => setRegForm({ ...regForm, kelas: e.target.value })}
                      style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 2.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", fontSize: "0.9rem" }} />
                  </div>
                  <div style={{ position: "relative" }}>
                    <LinkIcon size={14} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                    <input required placeholder="Link Berkas (Google Drive)" value={regForm.linkBerkas} onChange={e => setRegForm({ ...regForm, linkBerkas: e.target.value })}
                      style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 2.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "var(--bg-base)", color: "var(--text-primary)", fontSize: "0.9rem" }} />
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                    <button type="button" onClick={() => setShowRegisterForm(false)}
                      style={{ flex: 1, padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--border-subtle)", background: "transparent", color: "var(--text-secondary)", cursor: "pointer", fontWeight: 600 }}>
                      Batal
                    </button>
                    <button type="submit"
                      style={{ flex: 2, padding: "0.75rem", borderRadius: "8px", border: "none", background: "var(--brand)", color: "white", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem" }}>
                      Kirim Lamaran
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
