"use client";
import { useState } from "react";
import { Calendar, MapPin, Clock, Tag } from "lucide-react";
import { AGENDAS } from "@/lib/data";
import styles from "./page.module.css";

const CATEGORIES = [
  { key: "semua", label: "Semua" },
  { key: "recruitment", label: "Recruitment" },
  { key: "company_visit", label: "Company Visit" },
  { key: "kunjungan", label: "Kunjungan" },
  { key: "study_group", label: "Study Group" },
];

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

const CAT_BADGE: Record<string, string> = {
  recruitment: "badge-brand",
  company_visit: "badge-lpwan",
  kunjungan: "badge-meta-bio",
  study_group: "badge-meta-auto",
  lainnya: "badge-info",
};

const CAT_LABEL: Record<string, string> = {
  recruitment: "Recruitment",
  company_visit: "Company Visit",
  kunjungan: "Kunjungan",
  study_group: "Study Group",
  lainnya: "Lainnya",
};

export default function AgendaPage() {
  const [filter, setFilter] = useState("semua");

  const filtered =
    filter === "semua"
      ? AGENDAS
      : AGENDAS.filter((a) => a.category === filter);

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Calendar size={12} /> Agenda
          </span>
          <h1 className="section-title">
            Agenda & <span className="gradient-text">Kegiatan</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Semua kegiatan Elkom Lab: recruitment, company visit, kunjungan, dan
            study group.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="filter-bar">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`filter-btn ${filter === c.key ? "active" : ""}`}
                onClick={() => setFilter(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* List */}
          <div className={styles.agendaList}>
            {sorted.map((ag) => (
              <div key={ag.id} className={styles.agendaCard}>
                <div className={styles.agendaDateBox}>
                  <span className={styles.agendaDay}>
                    {new Date(ag.date).toLocaleDateString("id-ID", { day: "2-digit" })}
                  </span>
                  <span className={styles.agendaMonth}>
                    {new Date(ag.date).toLocaleDateString("id-ID", { month: "short" })}
                  </span>
                  <span className={styles.agendaYear}>
                    {new Date(ag.date).getFullYear()}
                  </span>
                </div>
                <div className={styles.agendaBody}>
                  <div className={styles.agendaMetas}>
                    <span className={`badge ${CAT_BADGE[ag.category]}`}>
                      <Tag size={10} /> {CAT_LABEL[ag.category]}
                    </span>
                    <span className={`badge ${STATUS_BADGE[ag.status]}`}>
                      {STATUS_LABEL[ag.status]}
                    </span>
                  </div>
                  <h3 className={styles.agendaTitle}>{ag.title}</h3>
                  <p className={styles.agendaDesc}>{ag.description}</p>
                  <div className={styles.agendaDetailRow}>
                    {ag.time && (
                      <span className={styles.agendaDetail}>
                        <Clock size={13} /> {ag.time}
                      </span>
                    )}
                    {ag.location && (
                      <span className={styles.agendaDetail}>
                        <MapPin size={13} /> {ag.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {sorted.length === 0 && (
            <div className="empty-state">
              <Calendar size={48} />
              <p>Belum ada agenda dalam kategori ini.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
