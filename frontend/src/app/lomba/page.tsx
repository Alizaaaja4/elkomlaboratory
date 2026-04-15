import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, Medal, ExternalLink, ArrowRight } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Lomba & Prestasi",
  description: "Prestasi lomba dan kompetisi Rangers Elkom Lab di berbagai ajang nasional dan internasional.",
};

export default function LombaPage() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Trophy size={12} /> Lomba & Prestasi
          </span>
          <h1 className="section-title">
            Prestasi <span className="gradient-text">Lomba</span>
          </h1>
          <p className="section-desc" style={{ margin: "0 auto" }}>
            Pencapaian Rangers Elkom Lab di berbagai kompetisi dan lomba teknologi
            tingkat nasional maupun internasional.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {ACHIEVEMENTS.length === 0 ? (
            <div className="empty-state">
              <Trophy size={48} />
              <p>Belum ada data prestasi lomba.</p>
            </div>
          ) : (
            <div className="grid-3">
              {ACHIEVEMENTS.map((ach: any) => (
                <div key={ach.id} className="card">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <Medal size={16} style={{ color: "var(--brand)" }} />
                    <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)" }}>{ach.competition}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                    <Trophy size={14} style={{ color: "var(--brand)" }} />
                    <span style={{ fontWeight: 700, color: "var(--brand-light)" }}>{ach.award}</span>
                  </div>
                  <h4 style={{ fontWeight: 700, marginBottom: "0.5rem" }}>{ach.title}</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    {ach.team_members?.slice(0, 2).join(", ")}
                    {ach.team_members?.length > 2 && ` +${ach.team_members.length - 2}`}
                  </p>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "auto" }}>{ach.year}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link href="/prestasi" className="btn btn-secondary btn-sm">
              Lihat Semua Prestasi <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
