"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Users, Mail, GraduationCap } from "lucide-react";
import { MEMBERS, SUPERVISORS, Member } from "@/lib/data";
import styles from "./page.module.css";

const ROLE_LABELS: Record<string, string> = {
  koor: "Koordinator",
  wakil_koor: "Wakil Koordinator",
  sekretaris: "Sekretaris",
  bendahara: "Bendahara",
  divisi_sdm: "Divisi SDM",
  divisi_alat: "Divisi Alat",
  divisi_admin: "Divisi Admin",
  divisi_praktikum: "Divisi Praktikum",
  divisi_kreatif: "Divisi Kreatif",
  graduate_research_assistant: "Research Assistant (S2)",
};

const FOCUS_LABELS: Record<string, string> = {
  lpwan: "LPWAN",
  metasurface_biomedical: "Meta-Bio",
  metasurface_automotive: "Meta-Auto",
};

export default function AnggotaPage() {
  const [activeTab, setActiveTab] = useState<"riset" | "praktikum">("riset");

  const risetPembina = SUPERVISORS.find((s) => s.division_focus === "riset");
  const praktikumPembina = SUPERVISORS.find((s) => s.division_focus === "praktikum");

  const risetMembers = MEMBERS.filter((m) => m.division === "riset");
  const praktikumMembers = MEMBERS.filter((m) => m.division === "praktikum");

  return (
    <div>
      <div className="page-header" style={{ padding: "8rem 0 2rem" }}>
        <div className="container">
          <span className="section-label" style={{ margin: "0 auto 1rem" }}>
            <Users size={12} /> Tim Elkom
          </span>
          <h1 className="section-title">
            Struktur <span className="gradient-text">Organisasi</span>
          </h1>
          
          <div className={styles.tabContainer}>
             <button 
               className={`${styles.tabBtn} ${activeTab === "riset" ? styles.activeTab : ""}`}
               onClick={() => setActiveTab("riset")}
             >
               Divisi Riset
             </button>
             <button 
               className={`${styles.tabBtn} ${activeTab === "praktikum" ? styles.activeTab : ""}`}
               onClick={() => setActiveTab("praktikum")}
             >
               Divisi Praktikum
             </button>
          </div>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0, paddingBottom: "5rem" }}>
        <div className="container" style={{ maxWidth: "1600px", overflowX: "auto" }}>
          
          {/* ================= RISET TREE ================= */}
          {activeTab === "riset" && (
            <div className={styles.treeSection}>
              
              {/* Root Level: Pembina */}
              {risetPembina && (
                <div className={styles.treeNode}>
                  <PembinaCard supervisor={risetPembina} />
                  <div className={styles.treeLineVertical} />
                </div>
              )}

              {/* Core Level: Koor & Wakil */}
              <div className={styles.treeNodeCore}>
                {/* Graduate Assistant Hangs off to the left */}
                {risetMembers.find(m => m.role === "graduate_research_assistant") && (
                   <div className={styles.gradAssistantSide}>
                     <MicroCard member={risetMembers.find(m => m.role === "graduate_research_assistant")!} variant="graduate" />
                     <div className={styles.horizontalSideConnector} />
                   </div>
                )}

                <div className={styles.leadersSejajar}>
                  {risetMembers.find(m => m.role === "koor") && (
                    <MicroCard member={risetMembers.find(m => m.role === "koor")!} variant="core" />
                  )}
                  {risetMembers.find(m => m.role === "wakil_koor") && (
                    <MicroCard member={risetMembers.find(m => m.role === "wakil_koor")!} variant="core" />
                  )}
                </div>

                <div className={styles.treeLineVertical} style={{ height: "25px", marginTop: "10px" }} />
              </div>

              {/* MAJORS: Organisasi Lab vs Kelompok Keahlian */}
              <div className={styles.orgBranches}>
                
                {/* BRANCH A: Organisasi & Divisi Lab */}
                <div className={styles.orgBranchMainGroup}>
                  <div className={styles.branchMainHeader}>Struktur Divisi Lab</div>
                  <div className={styles.treeLineVertical} />
                  
                  {/* Inside Organizatio Tree */}
                  <div className={styles.orgBranchesInner}>
                    
                    <div className={styles.orgBranchInner}>
                      <div className={styles.branchHeader}>Pengurus Inti</div>
                      <div className={styles.memberListCol}>
                        {risetMembers.filter(m => ["sekretaris", "bendahara"].includes(m.role)).map(m => (
                          <MicroCard key={m.id} member={m} />
                        ))}
                      </div>
                    </div>

                    <div className={styles.orgBranchInner}>
                      <div className={styles.branchHeader}>Divisi Alat</div>
                      <div className={styles.memberListCol}>
                        {risetMembers.filter(m => m.role === "divisi_alat").map(m => (
                          <MicroCard key={m.id} member={m} />
                        ))}
                      </div>
                    </div>

                    <div className={styles.orgBranchInner}>
                      <div className={styles.branchHeader}>Divisi SDM</div>
                      <div className={styles.memberListCol}>
                        {risetMembers.filter(m => m.role === "divisi_sdm").map(m => (
                          <MicroCard key={m.id} member={m} />
                        ))}
                      </div>
                    </div>

                    <div className={styles.orgBranchInner}>
                      <div className={styles.branchHeader}>Divisi Kreatif</div>
                      <div className={styles.memberListCol}>
                        {risetMembers.filter(m => m.role === "divisi_kreatif").map(m => (
                          <MicroCard key={m.id} member={m} />
                        ))}
                      </div>
                    </div>

                  </div>
                </div>


                {/* BRANCH B: Kelompok Keahlian (KK) */}
                <div className={styles.orgBranchMainGroup}>
                  <div className={styles.branchMainHeader} style={{ background: "var(--bg-surface)", color: "var(--brand)", border: "1px solid var(--brand)", boxShadow: "0 0 10px rgba(139,16,16,0.2)"}}>Kelompok Keahlian</div>
                  <div className={styles.treeLineVertical} />
                  
                  {/* Inside KK Tree - Filtering ALL riset members explicitly by research focus */}
                  {/* Note: Members with Koordinator role also belong to their focus group */}
                  <div className={styles.orgBranchesInner}>
                    
                    <div className={styles.orgBranchInner}>
                       <div className={styles.branchHeader}>LPWAN</div>
                       <div className={styles.memberListCol}>
                          {risetMembers.filter(m => m.research_focus === "lpwan" && m.role !== "graduate_research_assistant").map(m => (
                             <MicroCard key={`kk-${m.id}`} member={m} />
                          ))}
                       </div>
                    </div>

                    <div className={styles.orgBranchInner}>
                       <div className={styles.branchHeader}>Metasurface Biomed.</div>
                       <div className={styles.memberListCol}>
                          {risetMembers.filter(m => m.research_focus === "metasurface_biomedical" && m.role !== "graduate_research_assistant").map(m => (
                             <MicroCard key={`kk-${m.id}`} member={m} />
                          ))}
                       </div>
                    </div>

                    <div className={styles.orgBranchInner}>
                       <div className={styles.branchHeader}>Metasurface Auto.</div>
                       <div className={styles.memberListCol}>
                          {risetMembers.filter(m => m.research_focus === "metasurface_automotive" && m.role !== "graduate_research_assistant").map(m => (
                             <MicroCard key={`kk-${m.id}`} member={m} />
                          ))}
                       </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}


          {/* ================= PRAKTIKUM TREE ================= */}
          {activeTab === "praktikum" && (
            <div className={styles.treeSection}>
              {/* Root Level: Pembina */}
              {praktikumPembina && (
                <div className={styles.treeNode}>
                  <PembinaCard supervisor={praktikumPembina} />
                  <div className={styles.treeLineVertical} />
                </div>
              )}

              {/* Core Level: Koor & Wakil (Sejajar) */}
              <div className={styles.treeNodeCore}>
                {/* Center Connector from pembina comes down safely here */}
                <div className={styles.leadersSejajar}>
                  {praktikumMembers.find(m => m.role === "koor") && (
                    <MicroCard member={praktikumMembers.find(m => m.role === "koor")!} variant="core" />
                  )}
                  {praktikumMembers.find(m => m.role === "wakil_koor") && (
                    <MicroCard member={praktikumMembers.find(m => m.role === "wakil_koor")!} variant="core" />
                  )}
                </div>
                <div className={styles.treeLineVertical} style={{ height: "25px", marginTop: "10px" }} />
              </div>

              {/* Branch Level */}
              <div className={styles.orgBranchesInner}>
                
                <div className={styles.orgBranchInner}>
                  <div className={styles.branchHeader}>Divisi Praktikum</div>
                  <div className={styles.memberListCol}>
                    {praktikumMembers.filter(m => m.role === "divisi_praktikum").map(m => (
                      <MicroCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>

                <div className={styles.orgBranchInner}>
                  <div className={styles.branchHeader}>Divisi Alat</div>
                  <div className={styles.memberListCol}>
                    {praktikumMembers.filter(m => m.role === "divisi_alat").map(m => (
                      <MicroCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>

                <div className={styles.orgBranchInner}>
                  <div className={styles.branchHeader}>Divisi SDM</div>
                  <div className={styles.memberListCol}>
                    {praktikumMembers.filter(m => m.role === "divisi_sdm").map(m => (
                      <MicroCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>
                
                <div className={styles.orgBranchInner}>
                  <div className={styles.branchHeader}>Divisi Admin</div>
                  <div className={styles.memberListCol}>
                    {praktikumMembers.filter(m => m.role === "divisi_admin").map(m => (
                      <MicroCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>

                <div className={styles.orgBranchInner}>
                  <div className={styles.branchHeader}>Divisi Kreatif</div>
                  <div className={styles.memberListCol}>
                    {praktikumMembers.filter(m => m.role === "divisi_kreatif").map(m => (
                      <MicroCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>

      {/* Join CTA */}
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p className="section-desc" style={{ margin: "0 auto 1.5rem" }}>
            Ingin bergabung dengan Rangers Elkom?
          </p>
          <Link href="/recruitment" className="btn btn-primary btn-lg">
            Daftar Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}

function PembinaCard({ supervisor }: { supervisor: any }) {
  return (
    <div className={styles.pembinaCard}>
      <div className={styles.avatarLarge}>
        {supervisor.name.replace(/[^a-zA-Z]/g, "").substring(0, 3).toUpperCase()}
      </div>
      <h4>{supervisor.name}</h4>
      <p className={styles.textMuted}>{supervisor.title}</p>
    </div>
  );
}

function MicroCard({ member, variant = "default" }: { member: Member, variant?: "default" | "core" | "graduate" }) {
  const isCore = variant === "core";
  const isGrad = variant === "graduate";

  return (
    <div className={`${styles.microCard} ${isCore ? styles.coreBorder : ""} ${isGrad ? styles.gradBorder : ""}`}>
      <div className={styles.microAvatar}>
        {member.name.replace(/[^a-zA-Z]/g, "").substring(0, 2).toUpperCase()}
      </div>
      <div className={styles.microInfo}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}>
          <h4 className={styles.microName} title={member.name}>{member.name}</h4>
          <a href={`mailto:${member.email}`} title={member.email} className={styles.microMailIcon}>
            <Mail size={10} />
          </a>
        </div>
        <div style={{ display: "flex", gap: "4px", margin: "2px 0 4px" }}>
            <span className={styles.tinyBadge} style={{ background: isGrad ? "transparent" : "var(--brand-dark)" }}>
               {member.degree}
            </span>
            {member.research_focus && (
               <span className={styles.tinyBadge} style={{ background: "var(--bg-elevated)", color: "var(--text-secondary)", border: "1px solid var(--border-subtle)" }}>
                 {FOCUS_LABELS[member.research_focus].slice(0,3)}
               </span>
            )}
        </div>
        <p className={styles.microRole}>{ROLE_LABELS[member.role]}</p>
      </div>
    </div>
  );
}
