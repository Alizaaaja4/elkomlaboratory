"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/praktikum", label: "Praktikum" },
  { href: "/riset", label: "Riset" },
  { href: "/anggota", label: "Anggota" },
  {
    href: "/prestasi",
    label: "Prestasi",
    sub: [
      { href: "/lomba", label: "Lomba" },
      { href: "/publikasi", label: "Publikasi" },
    ],
  },
  {
    href: "/agenda",
    label: "Agenda",
    sub: [
      { href: "/agenda/recruitment", label: "Recruitment" },
      { href: "/agenda/company-visit", label: "Company Visit" },
      { href: "/agenda/kunjungan", label: "Kunjungan" },
      { href: "/agenda/study-group", label: "Study Group" },
      { href: "/agenda/workshop", label: "Workshop" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname && pathname.startsWith("/admin")) return null;

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo — text only */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoText}>
            <span className={styles.logoElkom}>ELKOM</span>
            <span className={styles.logoSub}>Laboratory</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.navLinks}>
          {NAV_LINKS.map((link) =>
            link.sub ? (
              <li
                key={link.href}
                className={styles.navItem}
                onMouseEnter={() => setActiveDropdown(link.href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className={styles.navLink}>
                  {link.label}
                  <span className={styles.chevron}>▾</span>
                </button>
                {activeDropdown === link.href && (
                  <div className={styles.dropdown}>
                    {link.sub.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={styles.dropdownItem}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={link.href} className={styles.navItem}>
                <Link href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Theme Toggle only (no admin button) */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginLeft: "auto" }}>
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(139,16,16,0.1)",
                border: "1px solid rgba(139,16,16,0.25)",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                color: "var(--brand)",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              aria-label="Toggle Theme"
            >
              {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <div key={link.href}>
              {link.sub ? (
                <>
                  <button
                    className={styles.mobileLink}
                    style={{ width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between" }}
                    onClick={() => setMobileExpanded(mobileExpanded === link.href ? null : link.href)}
                  >
                    {link.label}
                    <span style={{ transition: "transform 0.2s", transform: mobileExpanded === link.href ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
                  </button>
                  {mobileExpanded === link.href && (
                    <div className={styles.mobileSub}>
                      {link.sub.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={styles.mobileSubLink}
                          onClick={() => { setOpen(false); setMobileExpanded(null); }}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  className={styles.mobileLink}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
