import type { Metadata } from "next";
import Link from "next/link";
import { Radio, Waves, Heart, Car, Cpu, Wifi, Globe, BookOpen, ArrowRight } from "lucide-react";
import { PUBLICATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Divisi Riset",
  description:
    "Divisi Riset Elkom Lab — LPWAN dan Metasurface. Penelitian inovatif di bidang komunikasi nirkabel dan rekayasa antena.",
};

const LPWAN_TOPICS = [
  {
    icon: <Wifi size={22} />,
    title: "LoRa & LoRaWAN",
    desc: "Desain dan optimasi jaringan LoRaWAN untuk berbagai skenario: smart city, pertanian, dan industri.",
  },
  {
    icon: <Globe size={22} />,
    title: "NB-IoT & Sigfox",
    desc: "Komparasi performa teknologi LPWAN standar: NB-IoT, Sigfox, dan alternatifnya.",
  },
  {
    icon: <Cpu size={22} />,
    title: "V2X Communication",
    desc: "Penelitian Vehicle-to-Everything communication untuk kendaraan otonom berbasis 5G NR.",
  },
  {
    icon: <Radio size={22} />,
    title: "Coverage Optimization",
    desc: "Optimasi coverage LPWAN menggunakan algoritma metaheuristik dan machine learning.",
  },
];

const META_BIO_TOPICS = [
  "Antena patch non-invasif untuk deteksi glukosa darah",
  "Frequency Selective Surface (FSS) biokompatibel",
  "Metasurface untuk SAR reduction pada perangkat wearable",
  "Sensor berbasis resonansi metasurface untuk diagnosis medis",
];

const META_AUTO_TOPICS = [
  "Antena reconfigurable untuk sistem radar otomotif 77 GHz",
  "Metasurface untuk beam steering kendaraan otonom",
  "Antena V2X berbasis metasurface untuk komunikasi C-V2X",
  "Low-profile antenna ADAS dengan gain tinggi",
];

export default function RisetPage() {
  const allPubs = PUBLICATIONS;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Cpu size={12} /> Divisi Riset
          </span>
          <h1 className="section-title">
            Divisi <span className="gradient-text">Riset</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Berfokus pada penelitian mutakhir di bidang LPWAN dan Metasurface
            untuk aplikasi biomedis, otomotif, dan ekosistem IoT masa depan.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
            <span className="badge badge-lpwan"><Radio size={11} /> LPWAN</span>
            <span className="badge badge-meta-bio"><Waves size={11} /> Metasurface Biomedical</span>
            <span className="badge badge-meta-auto"><Waves size={11} /> Metasurface Automotive</span>
          </div>
        </div>
      </div>

      {/* ===== LPWAN SECTION ===== */}
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
            <div style={{ 
              background: "rgba(59,130,246,0.12)", 
              borderRadius: "12px", 
              padding: "0.75rem", 
              color: "#60a5fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Radio size={28} />
            </div>
            <div>
              <span className="badge badge-lpwan" style={{ marginBottom: "0.4rem", display: "inline-flex" }}>Sub-Divisi</span>
              <h2 className="section-title" style={{ margin: 0, fontSize: "1.75rem" }}>
                Riset <span className="gradient-text">LPWAN</span>
              </h2>
            </div>
          </div>
          <p className="section-desc" style={{ marginBottom: "2rem" }}>
            Low Power Wide Area Network — riset teknologi komunikasi jarak jauh berdaya rendah untuk ekosistem IoT masa depan.
          </p>
          <div className="grid-2">
            {LPWAN_TOPICS.map((t) => (
              <div key={t.title} className="card" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ 
                  background: "rgba(59,130,246,0.1)", 
                  borderRadius: "10px", 
                  padding: "0.6rem",
                  color: "#60a5fa",
                  flexShrink: 0
                }}>
                  {t.icon}
                </div>
                <div>
                  <h3 style={{ marginBottom: "0.4rem", fontSize: "1rem", fontWeight: 700 }}>{t.title}</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== METASURFACE SECTION ===== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
            <div style={{ 
              background: "rgba(236,72,153,0.12)", 
              borderRadius: "12px", 
              padding: "0.75rem", 
              color: "#f472b6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Waves size={28} />
            </div>
            <div>
              <span className="badge badge-meta-bio" style={{ marginBottom: "0.4rem", display: "inline-flex" }}>Sub-Divisi</span>
              <h2 className="section-title" style={{ margin: 0, fontSize: "1.75rem" }}>
                Riset <span className="gradient-text">Metasurface</span>
              </h2>
            </div>
          </div>
          <p className="section-desc" style={{ marginBottom: "2rem" }}>
            Rekayasa antena dan metasurface untuk aplikasi Biomedical dan Automotive — teknologi gelombang elektromagnetik masa depan.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {/* Biomedical */}
            <div className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ background: "rgba(236,72,153,0.12)", borderRadius: "8px", padding: "0.5rem", color: "#f472b6", display: "flex" }}>
                  <Heart size={20} />
                </div>
                <div>
                  <span className="badge badge-meta-bio" style={{ fontSize: "0.7rem" }}>Sub-Fokus</span>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0.2rem 0 0" }}>Biomedical</h3>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {META_BIO_TOPICS.map((area) => (
                  <div key={area} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#f472b6", flexShrink: 0, marginTop: "0.55rem" }} />
                    {area}
                  </div>
                ))}
              </div>
            </div>

            {/* Automotive */}
            <div className="card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ background: "rgba(251,146,60,0.12)", borderRadius: "8px", padding: "0.5rem", color: "#fb923c", display: "flex" }}>
                  <Car size={20} />
                </div>
                <div>
                  <span className="badge badge-meta-auto" style={{ fontSize: "0.7rem" }}>Sub-Fokus</span>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0.2rem 0 0" }}>Automotive</h3>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {META_AUTO_TOPICS.map((area) => (
                  <div key={area} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fb923c", flexShrink: 0, marginTop: "0.55rem" }} />
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PUBLIKASI SECTION ===== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="section-label"><BookOpen size={12} /> Publikasi Riset</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Publikasi <span className="gradient-text">Terpublikasi</span>
              </h2>
            </div>
            <Link href="/publikasi" className="btn btn-secondary btn-sm">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>
          {allPubs.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={48} />
              <p>Belum ada publikasi tersedia.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {allPubs.slice(0, 4).map((pub) => (
                <div key={pub.id} className="card" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <span className={`badge ${pub.division === "lpwan" ? "badge-lpwan" : "badge-meta-bio"}`}>
                      {pub.division === "lpwan" ? "LPWAN" : "Metasurface"}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{pub.year}</span>
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: "0.95rem" }}>{pub.title}</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    {pub.authors?.join(", ")} · <em>{pub.journal}</em>
                  </p>
                  {pub.doi_url && (
                    <a href={pub.doi_url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--brand)", fontSize: "0.85rem", fontWeight: 600 }}>
                      DOI →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
