"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, Users, Trophy, BookOpen, Calendar, LogOut,
  FileText, BookMarked, ChevronDown, ChevronRight
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [agendaOpen, setAgendaOpen] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("elkom_admin_auth");
    if (!auth && pathname !== "/admin/login") {
      router.replace("/admin/login");
    } else {
      setRole(auth);
      setIsAuth(true);
    }
  }, [pathname, router]);

  // If we are at login page, don't show sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!isAuth) return <div style={{ height: "100vh" }} />;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-base)" }}>
      {/* Sidebar */}
      <aside style={{
        width: "260px",
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border-subtle)",
        padding: "1.5rem 0",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0
      }}>
        <div style={{ padding: "0 1.5rem 1.5rem", borderBottom: "1px solid var(--border-subtle)", marginBottom: "1rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800 }}>Admin Panel</h2>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Elkom Laboratory</p>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "0.2rem", padding: "0 1rem", flex: 1 }}>
          <SidebarItem href="/admin" icon={<LayoutDashboard size={18} />} label="Dashboard" active={pathname === "/admin"} />
          <SidebarItem href="/admin/anggota" icon={<Users size={18} />} label="Kelola Anggota" active={pathname.includes("/admin/anggota")} />
          <SidebarItem href="/admin/prestasi" icon={<Trophy size={18} />} label="Prestasi" active={pathname.includes("/admin/prestasi")} />
          {(role === "admin_riset" || role === "admin_master") && (
            <SidebarItem href="/admin/publikasi" icon={<BookOpen size={18} />} label="Publikasi" active={pathname.includes("/admin/publikasi")} />
          )}

          {/* Praktikum sub-menu */}
          {(role === "admin_praktikum" || role === "admin_master") && (
            <>
              <div style={{ marginTop: "0.5rem", marginBottom: "0.25rem", padding: "0 0.25rem" }}>
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Praktikum</span>
              </div>
              <SidebarItem href="/admin/praktikum/soal-tp" icon={<FileText size={18} />} label="Soal TP" active={pathname.includes("/admin/praktikum/soal-tp")} />
              <SidebarItem href="/admin/praktikum/modul" icon={<BookMarked size={18} />} label="Modul Elkom" active={pathname.includes("/admin/praktikum/modul")} />
            </>
          )}

          {/* Agenda */}
          <div style={{ marginTop: "0.5rem" }}>
            <button
              onClick={() => setAgendaOpen(!agendaOpen)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                gap: "0.75rem", padding: "0.75rem 1rem", width: "100%",
                borderRadius: "8px", color: pathname.includes("/admin/agenda") ? "white" : "var(--text-secondary)",
                background: pathname.includes("/admin/agenda") ? "var(--brand)" : "transparent",
                border: "none", fontSize: "0.9rem", fontWeight: 500, cursor: "pointer", transition: "all 0.2s"
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <Calendar size={18} /> Agenda
              </span>
              {agendaOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {agendaOpen && (
              <div style={{ marginLeft: "1rem", marginTop: "0.2rem", display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                <SidebarItem href="/admin/agenda" icon={<span style={{ width: 18 }} />} label="Semua Agenda" active={pathname === "/admin/agenda"} small />
                <SidebarItem href="/agenda/recruitment" icon={<span style={{ width: 18 }} />} label="Recruitment" active={false} small />
                <SidebarItem href="/agenda/company-visit" icon={<span style={{ width: 18 }} />} label="Company Visit" active={false} small />
                <SidebarItem href="/agenda/kunjungan" icon={<span style={{ width: 18 }} />} label="Kunjungan" active={false} small />
                <SidebarItem href="/agenda/study-group" icon={<span style={{ width: 18 }} />} label="Study Group" active={false} small />
                <SidebarItem href="/agenda/workshop" icon={<span style={{ width: 18 }} />} label="Workshop" active={false} small />
              </div>
            )}
          </div>
        </nav>

        <div style={{ padding: "0 1rem" }}>
          <button
            onClick={() => { localStorage.removeItem("elkom_admin_auth"); router.push("/"); }}
            style={{
              display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem",
              width: "100%", color: "var(--text-accent)", borderRadius: "8px",
              background: "rgba(139, 16, 16, 0.1)", textAlign: "left", cursor: "pointer",
              border: "1px solid rgba(139, 16, 16, 0.3)", fontWeight: 600
            }}>
            <LogOut size={18} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "2.5rem", overflowY: "auto" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}

function SidebarItem({
  href, icon, label, active, small = false
}: {
  href: string; icon: React.ReactNode; label: string; active: boolean; small?: boolean
}) {
  return (
    <Link href={href} style={{
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      padding: small ? "0.55rem 0.75rem" : "0.75rem 1rem",
      borderRadius: "8px",
      color: active ? "white" : "var(--text-secondary)",
      background: active ? "var(--brand)" : "transparent",
      textDecoration: "none",
      fontSize: small ? "0.83rem" : "0.9rem",
      fontWeight: active ? 600 : 500,
      transition: "all 0.2s"
    }}>
      {icon}
      {label}
    </Link>
  );
}
