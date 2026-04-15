import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, Download, Tv, Info, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Divisi Praktikum",
  description: "Divisi Praktikum Elkom Lab — modul, jadwal, dan asisten praktikum.",
};

export default function PraktikumPage() {
  return (
    <div>
      <div className="page-header">
        <div className="container" style={{ textAlign: "center" }}>
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <FlaskConical size={12} /> Divisi Praktikum
          </span>
          <h1 className="section-title">
            Laboratorium <span className="gradient-text">Praktikum</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Menyediakan pendampingan untuk praktik elektronika dasar dan telekomunikasi.
            Temukan Modul dan Tugas Pendahuluan di sini.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            
            {/* Box Modul */}
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "2rem" }}>
              <div style={{ background: "rgba(139,16,16,0.1)", color: "var(--brand)", padding: "1rem", borderRadius: "50%", marginBottom: "1rem" }}>
                <FileText size={32} />
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>Modul Praktikum</h3>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                Unduh semua modul praktikum resmi Laboratorium Elektronika Komunikasi untuk setiap mata kuliah yang sedang berjalan.
              </p>
              <Link href="/admin/praktikum/modul" className="btn btn-outline">
                <Download size={16} /> Akses Berkas Modul
              </Link>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1rem" }}>*Akan dialihkan ke Google Drive</p>
            </div>

            {/* Box Soal TP */}
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "2rem" }}>
              <div style={{ background: "rgba(139,16,16,0.1)", color: "var(--brand)", padding: "1rem", borderRadius: "50%", marginBottom: "1rem" }}>
                <Info size={32} />
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>Tugas Pendahuluan (TP)</h3>
              <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                Soal Tugas Pendahuluan (TP) akan dirilis sebelum jadwal praktikum. Harap dikerjakan sebelum memasuki ruangan.
              </p>
              <Link href="/admin/praktikum/soal-tp" className="btn btn-primary">
                Lihat Soal TP <Download size={16} style={{ marginLeft: "0.3rem" }} />
              </Link>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "1rem" }}>*Akan dialihkan ke Google Drive</p>
            </div>

          </div>

          <div style={{ marginTop: "4rem", textAlign: "center" }}>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "1rem" }}>Panduan Praktikum</h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto 2rem" }}>
              Butuh panduan visual untuk merangkai komponen atau menggunakan software simulasi? Tim Asisten Praktikum menyediakan tutorial di YouTube.
            </p>
            <a href="https://www.youtube.com/@elkom_laboratory" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: "inline-flex", gap: "0.5rem", borderRadius: "999px" }}>
              <Tv size={16} style={{ color: "#ef4444" }} /> Tonton Tutorial di YouTube
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}
