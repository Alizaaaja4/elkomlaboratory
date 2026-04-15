"use client";
import { useState } from "react";
import { Trophy, Filter } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/data";
import type { Metadata } from "next";
import styles from "./page.module.css";

const COMPETITIONS = ["Semua", "Innovilage", "PKM", "Gemastik", "Lainnya"] as const;

const COMPETITION_COLORS: Record<string, string> = {
  Innovilage: "badge-success",
  PKM: "badge-lpwan",
  Gemastik: "badge-meta-bio",
  Lainnya: "badge-brand",
};

export default function PrestasiPage() {
  const [filter, setFilter] = useState<string>("Semua");

  const filtered =
    filter === "Semua"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.competition === filter);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Trophy size={12} /> Prestasi
          </span>
          <h1 className="section-title">
            Pencapaian <span className="gradient-text">Rangers Elkom</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Berbagai prestasi kompetisi yang telah diraih oleh anggota Elkom Lab
            di tingkat nasional dan internasional.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="filter-bar">
            {COMPETITIONS.map((c) => (
              <button
                key={c}
                className={`filter-btn ${filter === c ? "active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className={styles.achievementGrid}>
            {filtered.map((ach) => (
              <div key={ach.id} className={`card ${styles.achCard}`}>
                <div className={styles.achHeader}>
                  <span className={`badge ${COMPETITION_COLORS[ach.competition]}`}>
                    {ach.competition}
                  </span>
                  <span className={styles.achYear}>{ach.year}</span>
                </div>
                <div className={styles.achAward}>
                  <Trophy size={16} />
                  {ach.award}
                </div>
                <h3 className={styles.achTitle}>{ach.title}</h3>
                {ach.description && (
                  <p className={styles.achDesc}>{ach.description}</p>
                )}
                <div className={styles.achTeam}>
                  <span className={styles.achTeamLabel}>Tim:</span>
                  <span>{ach.team_members.join(", ")}</span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <Trophy size={48} />
              <p>Belum ada data prestasi untuk kategori ini.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
