"use client";
import { useState } from "react";
import { BookOpen, ExternalLink, Search } from "lucide-react";
import { PUBLICATIONS } from "@/lib/data";
import styles from "./page.module.css";

const DIVISIONS = ["Semua", "LPWAN", "Metasurface", "Umum"] as const;
const YEARS = ["Semua", "2024", "2023", "2022"] as const;
const TYPES = ["Semua", "Jurnal", "Konferensi", "Prosiding"] as const;

const TYPE_MAP: Record<string, string> = {
  journal: "jurnal",
  conference: "konferensi",
  proceedings: "prosiding",
};

export default function PublikasiPage() {
  const [divFilter, setDivFilter] = useState("Semua");
  const [yearFilter, setYearFilter] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = PUBLICATIONS.filter((p) => {
    const matchDiv =
      divFilter === "Semua" ||
      (divFilter === "LPWAN" && p.division === "lpwan") ||
      (divFilter === "Metasurface" && p.division === "metasurface") ||
      (divFilter === "Umum" && p.division === "umum");
    const matchYear = yearFilter === "Semua" || String(p.year) === yearFilter;
    const matchSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.authors.some((a) => a.toLowerCase().includes(search.toLowerCase()));
    return matchDiv && matchYear && matchSearch;
  });

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <BookOpen size={12} /> Publikasi Ilmiah
          </span>
          <h1 className="section-title">
            Publikasi <span className="gradient-text">Elkom Lab</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Kumpulan hasil riset dan publikasi ilmiah dari anggota Laboratorium
            Elektronika Komunikasi di jurnal dan konferensi nasional maupun internasional.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Search */}
          <div className={styles.searchBar}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Cari judul atau penulis..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className={styles.filterRow}>
            <div>
              <p className={styles.filterLabel}>Divisi</p>
              <div className="filter-bar">
                {DIVISIONS.map((d) => (
                  <button
                    key={d}
                    className={`filter-btn ${divFilter === d ? "active" : ""}`}
                    onClick={() => setDivFilter(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className={styles.filterLabel}>Tahun</p>
              <div className="filter-bar">
                {YEARS.map((y) => (
                  <button
                    key={y}
                    className={`filter-btn ${yearFilter === y ? "active" : ""}`}
                    onClick={() => setYearFilter(y)}
                  >
                    {y}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className={styles.resultCount}>{filtered.length} publikasi ditemukan</p>

          {/* List */}
          <div className={styles.pubList}>
            {filtered.map((pub, i) => (
              <div key={pub.id} className={styles.pubItem}>
                <div className={styles.pubNum}>[{i + 1}]</div>
                <div className={styles.pubBody}>
                  <div className={styles.pubMetas}>
                    <span
                      className={`badge ${pub.division === "lpwan" ? "badge-lpwan" : "badge-meta-bio"}`}
                    >
                      {pub.division === "lpwan" ? "LPWAN" : "Metasurface"}
                    </span>
                    <span className="badge badge-brand">{pub.type === "journal" ? "Jurnal" : pub.type === "conference" ? "Konferensi" : "Prosiding"}</span>
                    <span className={styles.pubYear}>{pub.year}</span>
                  </div>
                  <h3 className={styles.pubTitle}>{pub.title}</h3>
                  <p className={styles.pubAuthors}>{pub.authors.join(", ")}</p>
                  <p className={styles.pubJournal}>{pub.journal}</p>
                  {pub.doi_url && (
                    <a
                      href={pub.doi_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.pubDoi}
                    >
                      <ExternalLink size={12} />
                      DOI: {pub.doi_url}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <BookOpen size={48} />
              <p>Tidak ada publikasi yang sesuai filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
