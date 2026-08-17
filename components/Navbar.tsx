"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

const links = [
  { label: "about",      href: "#about" },
  { label: "skills",     href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "projects",   href: "#projects" },
  { label: "contact",    href: "#contact" },
];

function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      style={{
        display: "flex", alignItems: "center", gap: 6,
        background: "var(--purple-dim)",
        border: "1px solid var(--purple-border)",
        borderRadius: 999,
        padding: "5px 12px 5px 8px",
        color: "var(--purple-light)",
        fontFamily: "JetBrains Mono, monospace",
        fontSize: "0.75rem",
        fontWeight: 500,
        transition: "background 0.2s",
        whiteSpace: "nowrap" as const,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(127,0,255,0.2)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "var(--purple-dim)")}
    >
      <span style={{
        position: "relative" as const,
        width: 32, height: 18,
        background: isDark ? "rgba(127,0,255,0.35)" : "rgba(127,0,255,0.6)",
        borderRadius: 999,
        transition: "background 0.3s",
        flexShrink: 0,
        display: "inline-block",
      }}>
        <span style={{
          position: "absolute" as const,
          top: 3, left: isDark ? 3 : 17,
          width: 12, height: 12,
          background: "#fff",
          borderRadius: "50%",
          transition: "left 0.25s ease",
          boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
          display: "inline-block",
        }} />
      </span>
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "20px 60px",
      background: scrolled ? "var(--nav-bg-scroll)" : "var(--nav-bg-idle)",
      backdropFilter: "blur(16px)",
      borderBottom: scrolled ? "1px solid var(--purple-border)" : "1px solid var(--card-border)",
      transition: "all 0.3s ease",
    }}>
      <a href="#" style={{
        fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.1rem",
        color: "var(--purple-light)", letterSpacing: "-0.02em", textDecoration: "none",
      }}>
        olawale.dev
      </a>

      {/* Desktop nav */}
      <ul className="desktop-nav" style={{ display: "flex", gap: 36, listStyle: "none", alignItems: "center" }}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} style={{
              color: "var(--muted)", textDecoration: "none",
              fontSize: "0.85rem", fontWeight: 500,
              fontFamily: "JetBrains Mono, monospace",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--purple-light)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li><ThemeToggle isDark={isDark} onToggle={toggle} /></li>
      </ul>

      {/* Mobile: toggle + hamburger */}
      <div className="mobile-right" style={{ display: "none", alignItems: "center", gap: 12 }}>
        <ThemeToggle isDark={isDark} onToggle={toggle} />
        <button onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "var(--muted)", fontSize: "1.4rem" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "var(--mobile-menu-bg)", backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--card-border)",
          padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16,
        }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              style={{ color: "var(--muted)", textDecoration: "none",
                fontFamily: "JetBrains Mono, monospace", fontSize: "0.9rem" }}>
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav  { display: none !important; }
          .mobile-right { display: flex !important; }
          nav { padding: 16px 24px !important; }
        }
      `}</style>
    </nav>
  );
}