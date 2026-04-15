import Link from "next/link";
import {
  Zap,
  FlaskConical,
  Cpu,
  Trophy,
  BookOpen,
  Users,
  ArrowRight,
  Radio,
  Waves,
  Calendar,
  ChevronRight,
} from "lucide-react";
import {
  MEMBERS,
  SUPERVISORS,
  ACHIEVEMENTS,
  AGENDAS,
  PUBLICATIONS,
} from "@/lib/data";
import HeroAnimation from "@/components/HeroAnimation";
import styles from "./page.module.css";

const STATS = [
  { label: "Anggota Aktif", value: MEMBERS.length, suffix: "+" },
  { label: "Publikasi", value: PUBLICATIONS.length, suffix: "+" },
  { label: "Prestasi", value: ACHIEVEMENTS.length, suffix: "+" },
  { label: "Tahun Lab", value: new Date().getFullYear() - 2015, suffix: "+" },
];

const CATEGORY_LABELS: Record<string, string> = {
  recruitment: "Recruitment",
  company_visit: "Company Visit",
  kunjungan: "Kunjungan",
  study_group: "Study Group",
  lainnya: "Lainnya",
};

export default function HomePage() {
  const upcomingAgendas = AGENDAS.filter((a) => a.status === "upcoming").slice(0, 3);
  const recentAchievements = ACHIEVEMENTS.slice(0, 3);

  return (
    <div className={styles.home}>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.glowBlob1} />
          <div className={styles.glowBlob2} />
          <div className={styles.circuitLines} />
        </div>

        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <Zap size={12} />
              <span>Jurusan Teknik Telekomunikasi</span>
            </div>

          <h1 className={styles.heroTitle}>
            Laboratorium
            <br />
            <span className="gradient-text">Elektronika</span>
            <br />
            Komunikasi
          </h1>

          <p className={styles.heroSubtitle}>
            Official Account of Electronic Communication Laboratory.
            <br />
            Pusat riset dan praktikum elektronika & komunikasi modern.
          </p>

          <div className={styles.heroHashtags}>
            <span>#RANGERS</span>
            <span className={styles.dot}>·</span>
            <span>#AmplifyTheFuture</span>
          </div>

          <div className={styles.heroCtas}>
            <Link href="/riset" className="btn btn-primary btn-lg">
              Jelajahi Riset
              <ArrowRight size={18} />
            </Link>
            <Link href="/recruitment" className="btn btn-secondary btn-lg">
              Gabung Elkom
            </Link>
          </div>

          {/* Stats */}
          <div className={styles.statsRow}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <div className={styles.statValue}>
                  {s.value}{s.suffix}
                </div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.heroVisual}>
          <HeroAnimation />
        </div>
        </div>
      </section>

      {/* ===== DIVISI SECTION ===== */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="section-label">
              <FlaskConical size={12} /> Divisi Kami
            </span>
            <h2 className="section-title">
              Dua Pilar <span className="gradient-text">Elkom Lab</span>
            </h2>
            <p className="section-desc">
              Elkom Lab terdiri dari divisi Praktikum dan Riset yang saling mendukung
              ekosistem akademik dan inovasi teknologi.
            </p>
          </div>

          <div className={styles.divisiGrid}>
            {/* Praktikum Card */}
            <div className={`${styles.divisiCard} ${styles.divisiGlass}`}>
              <div className={styles.divisiIconWrap}>
                <FlaskConical size={28} />
              </div>
              <div>
                <div className={styles.divisiNum}>01</div>
                <h3 className={styles.divisiTitle}>Divisi Praktikum</h3>
                <p className={styles.divisiDesc}>
                  Mendampingi mahasiswa dalam kegiatan praktikum elektronika dan
                  telekomunikasi. Menyediakan modul, jadwal, dan materi belajar terstruktur.
                </p>
                <ul className={styles.divisiFeatures}>
                  <li>📅 Jadwal praktikum terstruktur</li>
                  <li>📄 Modul & materi downloadable</li>
                  <li>▶️ Tutorial di YouTube Channel</li>
                </ul>
                <Link href="/praktikum" className={`btn btn-outline btn-sm ${styles.divisiBtn}`}>
                  Lihat Praktikum <ChevronRight size={14} />
                </Link>
              </div>
            </div>

            {/* Riset Card */}
            <div className={`${styles.divisiCard} ${styles.divisiGlass}`}>
              <div className={styles.divisiIconWrap}>
                <Cpu size={28} />
              </div>
              <div>
                <div className={styles.divisiNum}>02</div>
                <h3 className={styles.divisiTitle}>Divisi Riset</h3>
                <p className={styles.divisiDesc}>
                  Berfokus pada penelitian mutakhir di bidang LPWAN (LoRaWAN, NB-IoT)
                  dan Metasurface untuk aplikasi biomedis dan otomotif.
                </p>
                <div className={styles.risetBadges}>
                  <span className="badge badge-lpwan">
                    <Radio size={11} /> LPWAN
                  </span>
                  <span className="badge badge-meta-bio">
                    <Waves size={11} /> Metasurface Biomedical
                  </span>
                  <span className="badge badge-meta-auto">
                    <Waves size={11} /> Metasurface Automotive
                  </span>
                </div>
                <div className={styles.risetLinks}>
                  <Link href="/riset" className={`btn btn-outline btn-sm ${styles.divisiBtn}`}>
                    Lihat Riset <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRESTASI SECTION ===== */}
      <section className={`section ${styles.prestasiSection}`}>
        <div className="container">
          <div className={`${styles.sectionHeader} ${styles.sectionHeaderRow}`}>
            <div>
              <span className="section-label">
                <Trophy size={12} /> Prestasi
              </span>
              <h2 className="section-title">
                Pencapaian <span className="gradient-text">Rangers Elkom</span>
              </h2>
            </div>
            <Link href="/prestasi" className="btn btn-secondary btn-sm">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid-3">
            {recentAchievements.map((ach) => (
              <div key={ach.id} className="card">
                <div className={styles.achCompetition}>{ach.competition}</div>
                <div className={styles.achAward}>
                  <Trophy size={14} />
                  {ach.award}
                </div>
                <h4 className={styles.achTitle}>{ach.title}</h4>
                <div className={styles.achMeta}>
                  <span>{ach.team_members.slice(0, 2).join(", ")}
                    {ach.team_members.length > 2 && ` +${ach.team_members.length - 2}`}
                  </span>
                  <span className={styles.achYear}>{ach.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AGENDA SECTION ===== */}
      <section className="section">
        <div className="container">
          <div className={`${styles.sectionHeader} ${styles.sectionHeaderRow}`}>
            <div>
              <span className="section-label">
                <Calendar size={12} /> Agenda
              </span>
              <h2 className="section-title">
                Agenda <span className="gradient-text">Mendatang</span>
              </h2>
            </div>
            <Link href="/agenda" className="btn btn-secondary btn-sm">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.agendaList}>
            {upcomingAgendas.map((ag) => (
              <div key={ag.id} className={styles.agendaItem}>
                <div className={styles.agendaDate}>
                  <span className={styles.agendaDay}>
                    {new Date(ag.date).toLocaleDateString("id-ID", { day: "2-digit" })}
                  </span>
                  <span className={styles.agendaMonth}>
                    {new Date(ag.date).toLocaleDateString("id-ID", { month: "short" })}
                  </span>
                </div>
                <div className={styles.agendaInfo}>
                  <span className={`badge badge-info`}>
                    {CATEGORY_LABELS[ag.category]}
                  </span>
                  <h4 className={styles.agendaTitle}>{ag.title}</h4>
                  <p className={styles.agendaDesc}>{ag.description.slice(0, 100)}…</p>
                </div>
                <span className={`badge badge-success ${styles.agendaStatus}`}>
                  Upcoming
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PUBLIKASI SECTION ===== */}
      <section className={`section ${styles.pubSection}`}>
        <div className="container">
          <div className={`${styles.sectionHeader} ${styles.sectionHeaderRow}`}>
            <div>
              <span className="section-label">
                <BookOpen size={12} /> Publikasi
              </span>
              <h2 className="section-title">
                Riset & <span className="gradient-text">Publikasi</span>
              </h2>
            </div>
            <Link href="/publikasi" className="btn btn-secondary btn-sm">
              Lihat Semua <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.pubList}>
            {PUBLICATIONS.slice(0, 3).map((pub) => (
              <div key={pub.id} className={styles.pubItem}>
                <span className={`badge ${pub.division === "lpwan" ? "badge-lpwan" : "badge-meta-bio"}`}>
                  {pub.division === "lpwan" ? "LPWAN" : "Metasurface"}
                </span>
                <h4 className={styles.pubTitle}>{pub.title}</h4>
                <p className={styles.pubMeta}>
                  {pub.authors.join(", ")} · {pub.journal} · {pub.year}
                </p>
                {pub.doi_url && (
                  <a
                    href={pub.doi_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.pubDoi}
                  >
                    DOI →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== CTA SECTION ===== */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaGlow} />
            <Users size={40} className={styles.ctaIcon} />
            <h2 className={styles.ctaTitle}>
              Bergabung dengan Rangers Elkom
            </h2>
            <p className={styles.ctaDesc}>
              Jadilah bagian dari komunitas riset dan praktikum terbaik. Daftar sebagai
              Asisten Praktikum atau Asisten Riset sekarang!
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/agenda/recruitment" className="btn btn-primary btn-lg">
                Daftar Sekarang <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
