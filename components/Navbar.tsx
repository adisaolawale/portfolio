"use client";
import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { ModeToggle } from "@/components/provider/ThemeToggle";
import { Code2 } from "lucide-react";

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
        background: "var(--accent)",
        border: "1px solid var(--primary-border)",
        borderRadius: 999,
        padding: "5px 12px 5px 8px",
        color: "var(--accent-foreground)",
        fontFamily: "JetBrains Mono, monospace",
        fontSize: "0.75rem",
        fontWeight: 500,
        transition: "background 0.2s",
        whiteSpace: "nowrap" as const,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(127,0,255,0.2)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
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

function NavLink({ href, label }: { href: string; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        color: hovered ? "var(--accent-foreground)" : "var(--muted-foreground)",
        textDecoration: "none",
        fontSize: "0.85rem", fontWeight: 500,
        fontFamily: "JetBrains Mono, monospace",
        transition: "color 0.2s",
        paddingBottom: 4,
      }}
    >
      {label}
      <span style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: 2,
        background: "var(--primary)", borderRadius: 2,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "transform 0.25s ease",
      }} />
    </a>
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
      padding: "16px 60px",
      background: scrolled ? "var(--nav-bg-scroll)" : "var(--nav-bg-idle)",
      backdropFilter: "blur(16px)",
      borderBottom: scrolled ? "1px solid var(--primary-border)" : "1px solid var(--border)",
      transition: "all 0.3s ease",
      overflowX: "hidden",
      maxWidth: "100vw",
    }}>
      <a href="#" style={{
        display: "flex", alignItems: "center", gap: 10,
        textDecoration: "none",
      }}>
        <span style={{
          width: 34, height: 34, borderRadius: 9,
          background: "var(--primary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 0 16px rgba(127,0,255,0.4)",
          flexShrink: 0,
        }}>
          <Code2 size={18} color="#fff" strokeWidth={2.4} />
        </span>
        <span style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.1rem",
          color: "var(--text)", letterSpacing: "-0.02em",
        }}>
          olawale<span style={{ color: "var(--accent-foreground)" }}>.dev</span>
        </span>
      </a>

      {/* Desktop nav */}
      <ul className="desktop-nav" style={{ display: "flex", gap: 36, listStyle: "none", alignItems: "center" }}>
        {links.map((l) => (
          <li key={l.href}>
            <NavLink href={l.href} label={l.label} />
          </li>
        ))}
        <li><ModeToggle /></li>
        <li className="nav-cta">
          <a href="#contact" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "var(--primary)", color: "#fff",
            padding: "9px 18px", borderRadius: 8,
            fontFamily: "JetBrains Mono, monospace", fontSize: "0.82rem", fontWeight: 600,
            textDecoration: "none",
            boxShadow: "0 0 20px rgba(127,0,255,0.3)",
            transition: "transform 0.15s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 0 28px rgba(127,0,255,0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(127,0,255,0.3)";
          }}
          >
            Hire Me ↗
          </a>
        </li>
      </ul>

      {/* Mobile: toggle + hamburger */}
      <div className="mobile-right" style={{ display: "none", alignItems: "center", gap: 12 }}>
        <ThemeToggle isDark={isDark} onToggle={toggle} />
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{
            background: "none", border: "none", color: "var(--muted-foreground)",
            fontSize: "1.4rem", width: 44, height: 44,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, cursor: "pointer",
          }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "var(--mobile-menu-bg)", backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16,
        }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              style={{ color: "var(--muted-foreground)", textDecoration: "none",
                fontFamily: "JetBrains Mono, monospace", fontSize: "0.9rem" }}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} style={{
            display: "inline-flex", justifyContent: "center",
            background: "var(--primary)", color: "#fff",
            padding: "10px 18px", borderRadius: 8,
            fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", fontWeight: 600,
            textDecoration: "none", marginTop: 4,
          }}>
            Hire Me ↗
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 1080px) {
          .desktop-nav { gap: 22px !important; }
          .nav-cta { display: none !important; }
          nav { padding: 16px 32px !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav  { display: none !important; }
          .mobile-right { display: flex !important; }
          nav { padding: 16px 20px !important; }
        }
      `}</style>
    </nav>
  );
}



// "use client";
// import { useState, useEffect } from "react";
// import { useTheme } from "@/context/ThemeContext";
// import { ModeToggle } from "@/components/provider/ThemeToggle";
// import { Code2 } from "lucide-react";

// const links = [
//   { label: "about",      href: "#about" },
//   { label: "skills",     href: "#skills" },
//   { label: "experience", href: "#experience" },
//   { label: "projects",   href: "#projects" },
//   { label: "contact",    href: "#contact" },
// ];

// function ThemeToggle({ isDark, onToggle }: { isDark: boolean; onToggle: () => void }) {
//   return (
//     <button
//       onClick={onToggle}
//       aria-label="Toggle theme"
//       style={{
//         display: "flex", alignItems: "center", gap: 6,
//         background: "var(--accent)",
//         border: "1px solid var(--primary-border)",
//         borderRadius: 999,
//         padding: "5px 12px 5px 8px",
//         color: "var(--accent-foreground)",
//         fontFamily: "JetBrains Mono, monospace",
//         fontSize: "0.75rem",
//         fontWeight: 500,
//         transition: "background 0.2s",
//         whiteSpace: "nowrap" as const,
//       }}
//       onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(127,0,255,0.2)")}
//       onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
//     >
//       <span style={{
//         position: "relative" as const,
//         width: 32, height: 18,
//         background: isDark ? "rgba(127,0,255,0.35)" : "rgba(127,0,255,0.6)",
//         borderRadius: 999,
//         transition: "background 0.3s",
//         flexShrink: 0,
//         display: "inline-block",
//       }}>
//         <span style={{
//           position: "absolute" as const,
//           top: 3, left: isDark ? 3 : 17,
//           width: 12, height: 12,
//           background: "#fff",
//           borderRadius: "50%",
//           transition: "left 0.25s ease",
//           boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
//           display: "inline-block",
//         }} />
//       </span>
//       {isDark ? "🌙" : "☀️"}
//     </button>
//   );
// }

// function NavLink({ href, label }: { href: string; label: string }) {
//   const [hovered, setHovered] = useState(false);
//   return (
//     <a
//       href={href}
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         position: "relative",
//         color: hovered ? "var(--accent-foreground)" : "var(--muted-foreground)",
//         textDecoration: "none",
//         fontSize: "0.85rem", fontWeight: 500,
//         fontFamily: "JetBrains Mono, monospace",
//         transition: "color 0.2s",
//         paddingBottom: 4,
//       }}
//     >
//       {label}
//       <span style={{
//         position: "absolute", left: 0, right: 0, bottom: 0, height: 2,
//         background: "var(--primary)", borderRadius: 2,
//         transform: hovered ? "scaleX(1)" : "scaleX(0)",
//         transformOrigin: "left",
//         transition: "transform 0.25s ease",
//       }} />
//     </a>
//   );
// }

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { theme, toggle } = useTheme();
//   const isDark = theme === "dark";

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <nav style={{
//       position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
//       display: "flex", alignItems: "center", justifyContent: "space-between",
//       padding: "16px 60px",
//       background: scrolled ? "var(--nav-bg-scroll)" : "var(--nav-bg-idle)",
//       backdropFilter: "blur(16px)",
//       borderBottom: scrolled ? "1px solid var(--primary-border)" : "1px solid var(--border)",
//       transition: "all 0.3s ease",
//     }}>
//       <a href="#" style={{
//         display: "flex", alignItems: "center", gap: 10,
//         textDecoration: "none",
//       }}>
//         <span style={{
//           width: 34, height: 34, borderRadius: 9,
//           background: "var(--primary)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           boxShadow: "0 0 16px rgba(127,0,255,0.4)",
//           flexShrink: 0,
//         }}>
//           <Code2 size={18} color="#fff" strokeWidth={2.4} />
//         </span>
//         <span style={{
//           fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.1rem",
//           color: "var(--text)", letterSpacing: "-0.02em",
//         }}>
//           olawale<span style={{ color: "var(--accent-foreground)" }}>.dev</span>
//         </span>
//       </a>

//       {/* Desktop nav */}
//       <ul className="desktop-nav" style={{ display: "flex", gap: 36, listStyle: "none", alignItems: "center" }}>
//         {links.map((l) => (
//           <li key={l.href}>
//             <NavLink href={l.href} label={l.label} />
//           </li>
//         ))}
//         <li><ModeToggle /></li>
//         <li>
//           <a href="#contact" style={{
//             display: "inline-flex", alignItems: "center", gap: 6,
//             background: "var(--primary)", color: "#fff",
//             padding: "9px 18px", borderRadius: 8,
//             fontFamily: "JetBrains Mono, monospace", fontSize: "0.82rem", fontWeight: 600,
//             textDecoration: "none",
//             boxShadow: "0 0 20px rgba(127,0,255,0.3)",
//             transition: "transform 0.15s, box-shadow 0.2s",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.transform = "translateY(-2px)";
//             e.currentTarget.style.boxShadow = "0 0 28px rgba(127,0,255,0.45)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.transform = "translateY(0)";
//             e.currentTarget.style.boxShadow = "0 0 20px rgba(127,0,255,0.3)";
//           }}
//           >
//             Hire Me ↗
//           </a>
//         </li>
//       </ul>

//       {/* Mobile: toggle + hamburger */}
//       <div className="mobile-right" style={{ display: "none", alignItems: "center", gap: 12 }}>
//         <ThemeToggle isDark={isDark} onToggle={toggle} />
//         <button onClick={() => setMenuOpen(!menuOpen)}
//           style={{ background: "none", border: "none", color: "var(--muted-foreground)", fontSize: "1.4rem" }}>
//           {menuOpen ? "✕" : "☰"}
//         </button>
//       </div>

//       {/* Mobile dropdown */}
//       {menuOpen && (
//         <div style={{
//           position: "absolute", top: "100%", left: 0, right: 0,
//           background: "var(--mobile-menu-bg)", backdropFilter: "blur(16px)",
//           borderBottom: "1px solid var(--border)",
//           padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16,
//         }}>
//           {links.map((l) => (
//             <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
//               style={{ color: "var(--muted-foreground)", textDecoration: "none",
//                 fontFamily: "JetBrains Mono, monospace", fontSize: "0.9rem" }}>
//               {l.label}
//             </a>
//           ))}
//           <a href="#contact" onClick={() => setMenuOpen(false)} style={{
//             display: "inline-flex", justifyContent: "center",
//             background: "var(--primary)", color: "#fff",
//             padding: "10px 18px", borderRadius: 8,
//             fontFamily: "JetBrains Mono, monospace", fontSize: "0.85rem", fontWeight: 600,
//             textDecoration: "none", marginTop: 4,
//           }}>
//             Hire Me ↗
//           </a>
//         </div>
//       )}

//       <style>{`
//         @media (max-width: 768px) {
//           .desktop-nav  { display: none !important; }
//           .mobile-right { display: flex !important; }
//           nav { padding: 16px 24px !important; }
//         }
//       `}</style>
//     </nav>
//   );
// }


