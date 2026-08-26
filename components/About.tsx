"use client";
import Reveal from "./Reveal";
import { Calendar, Rocket, Briefcase, GraduationCap } from "lucide-react";

const stats = [
  { icon: Calendar, title: "3+ Years", sub: "Coding & building" },
  { icon: Rocket, title: "Ayeo Lab", sub: "Founder & engineer" },
  { icon: Briefcase, title: "Freelance", sub: "Fiverr · Upwork" },
  { icon: GraduationCap, title: "CS Education", sub: "University of Ilorin" },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
        {"// who I am"}
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
        About Me
      </h2>

      <Reveal>
        <div className="about-grid">
          {/* Text — left on desktop */}
          <div className="text-col">
            <h3 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 700,
              fontSize: "1.4rem", marginBottom: 6,
            }}>
              I&apos;m passionate about building things that matter
            </h3>
            {[
              <>I&apos;m a <span style={{ color: "var(--accent-foreground)" }}>software engineer and backend developer</span> studying Computer Science Education at the University of Ilorin, Nigeria. I build practical software, scalable backend systems, automated workflows, and products that solve real-world problems.</>,
              <>I&apos;m the founder and lead developer of <span style={{ color: "var(--accent-foreground)" }}>Ayeo Lab</span> — an AI-powered student workspace designed to help university students learn, study, organize their academic work, and collaborate more effectively.</>,
              <>Alongside software engineering, I&apos;m developing my expertise in <span style={{ color: "var(--accent-foreground)" }}>data analytics and data science</span>, working with Python, SQL, data analysis, visualization, and machine learning. I&apos;m interested in turning data into useful insights, smarter systems, and better decisions.</>,
            ].map((text, i) => (
              <p key={i} style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                {text}
              </p>
            ))}

            <a href="#projects" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              marginTop: 8, alignSelf: "flex-start",
              background: "transparent", color: "var(--text)",
              border: "1px solid var(--border)",
              padding: "11px 24px", borderRadius: 8,
              fontWeight: 600, fontSize: "0.88rem", textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--primary-border)";
              e.currentTarget.style.color = "var(--accent-foreground)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text)";
            }}
            >
              See My Work ↗
            </a>
          </div>

          {/* Stats — right on desktop */}
          <div className="stats-col">
            <div className="stats-grid">
              {stats.map((s, i) => (
                <div key={i} style={{
                  background: "var(--card)", border: "1px solid var(--border)",
                  borderRadius: 14, padding: "20px",
                  display: "flex", flexDirection: "column", gap: 10,
                }}>
                  <span style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: "var(--accent)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--accent-foreground)",
                  }}>
                    <s.icon size={18} />
                  </span>
                  <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.15rem" }}>
                    {s.title}
                  </p>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.82rem" }}>{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          margin-top: 50px;
          align-items: start;
        }
        .text-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        @media (max-width: 768px) {
          #about { padding: 70px 24px !important; }
          .about-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
}



// "use client";
// import Reveal from "./Reveal";
// import Image from "next/image"


// // const stats = [
// //   { icon: "🎓", title: "CS Education", sub: "University of Ilorin · Year 3" },
// //   { icon: "🚀", title: "Timely", sub: "Founder · Social Workspace for Students" },
// //   { icon: "🌍", title: "Built for Africa", sub: "Ogun State, Nigeria · Global Vision" },
// //   { icon: "🎵", title: "Adisa", sub: "Aspiring Artist · Yoruba Cultural Advocate" },
// // ];

// export default function About() {
//   return (
//     <section id="about" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
//       <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//         {"// who I am"}
//       </p>
//       <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
//         About Me
//       </h2>

//       <Reveal>
//         <div className="about-grid">

//           {/* Stats — left on desktop, TOP on mobile */}
//           <div className="stats-col">
//             <Image
//               src="/portrait.png"
//               alt="Example"
//               width={300}
//               height={300}
//               style={{ borderRadius: 12 }}
//             />
//           </div>


//           {/* <div className="text-col">

//             {[
//               <>I&apos;m a <span style={{ color: "var(--accent-foreground)" }}>software engineer and backend developer</span> currently studying Computer Science Education at the University of Ilorin, Nigeria. I enjoy building practical systems, scalable backends, and products that solve real problems.</>,

//               <>I&apos;m the founder and lead developer of <span style={{ color: "var(--accent-foreground)" }}>Ayeo Lab</span> — an AI-powered student workspace designed to help university students learn, study, organize their academic work, and collaborate more effectively.</>,

//               <>Alongside software engineering, I&apos;m developing my skills in <span style={{ color: "var(--accent-foreground)" }}>data analytics and data science</span>, working with Python, SQL, data analysis, visualization, and machine learning as I expand my ability to turn data into useful insights and intelligent products.</>,

//             ].map((text, i) => (

//               <p key={i} style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.95rem" }}>{text}</p>

//             ))}

//           </div> */}

//           <div className="text-col">

//             {[
//               <>I&apos;m a <span style={{ color: "var(--accent-foreground)" }}>software engineer and backend developer</span> studying Computer Science Education at the University of Ilorin, Nigeria. I build practical software, scalable backend systems, automated workflows, and products that solve real-world problems.</>,

//               <>I&apos;m the founder and lead developer of <span style={{ color: "var(--accent-foreground)" }}>Ayeo Lab</span> — an AI-powered student workspace designed to help university students learn, study, organize their academic work, and collaborate more effectively.</>,

//               <>Alongside software engineering, I&apos;m developing my expertise in <span style={{ color: "var(--accent-foreground)" }}>data analytics and data science</span>, working with Python, SQL, data analysis, visualization, and machine learning. I&apos;m interested in turning data into useful insights, smarter systems, and better decisions.</>,

//             ].map((text, i) => (

//               <p
//                 key={i}
//                 style={{
//                   color: "var(--muted-foreground)",
//                   lineHeight: 1.8,
//                   fontSize: "0.95rem",
//                 }}
//               >
//                 {text}
//               </p>

//             ))}

//           </div>

//         </div>
//       </Reveal>

//       <style>{`
//         .about-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 60px;
//           margin-top: 50px;
//           align-items: start;
//         }
//         .stats-col {
//           display: flex;
//           flex-direction: column;
//           gap: 14px;
//           order: 1;
//         }
//         .text-col {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           order: 2;
//         }

//         @media (max-width: 768px) {
//           #about { padding: 70px 24px !important; }
//           .about-grid {
//             grid-template-columns: 1fr;
//             gap: 32px;
//           }
//           /* stats stay order:1 (top), text stays order:2 (bottom) — no change needed */
//         }
//       `}</style>
//     </section>
//   );
// }


