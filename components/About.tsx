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


          {/* <div className="text-col">

            {[
              <>I&apos;m a <span style={{ color: "var(--purple-light)" }}>software engineer and backend developer</span> currently studying Computer Science Education at the University of Ilorin, Nigeria. I enjoy building practical systems, scalable backends, and products that solve real problems.</>,

              <>I&apos;m the founder and lead developer of <span style={{ color: "var(--purple-light)" }}>Ayeo Lab</span> — an AI-powered student workspace designed to help university students learn, study, organize their academic work, and collaborate more effectively.</>,

              <>Alongside software engineering, I&apos;m developing my skills in <span style={{ color: "var(--purple-light)" }}>data analytics and data science</span>, working with Python, SQL, data analysis, visualization, and machine learning as I expand my ability to turn data into useful insights and intelligent products.</>,

            ].map((text, i) => (

              <p key={i} style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>{text}</p>

            ))}

          </div> */}

          <div className="text-col">

            {[
              <>I&apos;m a <span style={{ color: "var(--purple-light)" }}>software engineer and backend developer</span> studying Computer Science Education at the University of Ilorin, Nigeria. I build practical software, scalable backend systems, automated workflows, and products that solve real-world problems.</>,

              <>I&apos;m the founder and lead developer of <span style={{ color: "var(--purple-light)" }}>Ayeo Lab</span> — an AI-powered student workspace designed to help university students learn, study, organize their academic work, and collaborate more effectively.</>,

              <>Alongside software engineering, I&apos;m developing my expertise in <span style={{ color: "var(--purple-light)" }}>data analytics and data science</span>, working with Python, SQL, data analysis, visualization, and machine learning. I&apos;m interested in turning data into useful insights, smarter systems, and better decisions.</>,

            ].map((text, i) => (

              <p
                key={i}
                style={{
                  color: "var(--muted)",
                  lineHeight: 1.8,
                  fontSize: "0.95rem",
                }}
              >
                {text}
              </p>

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
