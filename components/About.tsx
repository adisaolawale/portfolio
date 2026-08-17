"use client";
import Reveal from "./Reveal";
import Image from "next/image"


// const stats = [
//   { icon: "🎓", title: "CS Education", sub: "University of Ilorin · Year 3" },
//   { icon: "🚀", title: "Timely", sub: "Founder · Social Workspace for Students" },
//   { icon: "🌍", title: "Built for Africa", sub: "Ogun State, Nigeria · Global Vision" },
//   { icon: "🎵", title: "Adisa", sub: "Aspiring Artist · Yoruba Cultural Advocate" },
// ];

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--purple-light)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
        {"// who I am"}
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        About Me
      </h2>

      <Reveal>
        <div className="about-grid">

          {/* Stats — left on desktop, TOP on mobile */}
          <div className="stats-col">
          <Image
             src="/portrait.png"
             alt="Example"
             width={300}
             height={300}
             style={{ borderRadius: 12 }}
          />
           </div>
          {/**<div className="stats-col">
            {stats.map((s, i) => (
              <div
                key={i}
                className="stat-card"
                style={{
                  background: "var(--card)", border: "1px solid var(--card-border)",
                  borderRadius: 12, padding: "18px 22px",
                  display: "flex", alignItems: "center", gap: 16,
                  transition: "border-color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--purple-border)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "var(--card-border)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateX(0)";
                }}
              >
                <div style={{
                  width: 40, height: 40, background: "var(--purple-dim)",
                  borderRadius: 10, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "1.2rem", flexShrink: 0,
                }}>
                  {s.icon}
                </div>
                <div>
                  <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem" }}>{s.title}</h4>
                  <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: 2 }}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>*/}

          {/* Text — right on desktop, BOTTOM on mobile */}
          <div className="text-col">
            {[
              <>I&apos;m a <span style={{ color: "var(--purple-light)" }}>backend engineer and software developer</span> currently studying Computer Science Education at the University of Ilorin, Nigeria. Passionate about building systems that scale and products that matter.</>,
              <>I&apos;m the solo founder of <span style={{ color: "var(--purple-light)" }}>AyeoLab</span> — a social workspace platform built for Nigerian university students, with a vision to expand across Africa. I also take freelance backend contracts via Fiverr and Upwork.</>,
              <>When I&apos;m not shipping code, I write music under the artist name <span style={{ color: "var(--purple-light)" }}>Adisa</span>, explore Yoruba cultural identity, and think about how technology can serve underrepresented communities.</>,
            ].map((text, i) => (
              <p key={i} style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>{text}</p>
            ))}
          </div>

        </div>
      </Reveal>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 50px;
          align-items: start;
        }
        .stats-col {
          display: flex;
          flex-direction: column;
          gap: 14px;
          order: 1;
        }
        .text-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
          order: 2;
        }

        @media (max-width: 768px) {
          #about { padding: 70px 24px !important; }
          .about-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          /* stats stay order:1 (top), text stays order:2 (bottom) — no change needed */
        }
      `}</style>
    </section>
  );
}
