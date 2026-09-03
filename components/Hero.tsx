"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  SiTypescript, SiNodedotjs, SiExpress, SiPostgresql,
  SiPrisma, SiRedis, SiReact, SiNextdotjs,
} from "react-icons/si";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

const techStack = [
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: SiExpress, label: "Express" },
  { icon: SiPostgresql, label: "PostgreSQL" },
  { icon: SiPrisma, label: "Prisma" },
  { icon: SiRedis, label: "Redis" },
  { icon: SiReact, label: "React Native" },
  { icon: SiNextdotjs, label: "Next.js" },
];

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 60px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `
            radial-gradient(ellipse 55% 45% at 75% 30%, rgba(127,0,255,0.16) 0%, transparent 70%),
            radial-gradient(ellipse 40% 30% at 10% 80%, rgba(127,0,255,0.08) 0%, transparent 60%)
          `,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: `
            linear-gradient(rgba(127,0,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(127,0,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 70% 60% at 30% 20%, black 0%, transparent 70%)",
        }}
      />

      <div className="hero-grid" style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        gap: 60,
        alignItems: "center",
        maxWidth: 1200,
        margin: "0 auto",
        width: "100%",
      }}>
        {/* Left: text */}
        <div>
          <motion.div
            {...fadeUp(0)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(127,0,255,0.12)",
              border: "1px solid var(--primary-border)",
              color: "var(--accent-foreground)",
              padding: "6px 16px",
              borderRadius: 999,
              fontSize: "0.72rem",
              fontFamily: "JetBrains Mono, monospace",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            <span style={{
              width: 7, height: 7, background: "#22c55e", borderRadius: "50%",
              boxShadow: "0 0 8px #22c55e", animation: "pulse-dot 2s infinite",
              display: "inline-block",
            }} />
            Open to new opportunities
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "clamp(2.6rem, 5.5vw, 4.4rem)",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Hi, I&apos;m <span style={{ color: "var(--accent-foreground)" }}>Olawale</span>
            <br />
            I build things.
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            style={{
              maxWidth: 560,
              color: "var(--muted-foreground)",
              fontSize: "1rem",
              marginTop: 20,
              lineHeight: 1.7,
            }}
          >
            I build full-stack applications, scalable backend systems, automated
            workflows, and AI-powered products. I&apos;m currently building{" "}
            <span style={{ color: "var(--accent-foreground)" }}>Ayeo</span>, an
            AI-powered student workspace, while expanding my expertise in data
            analytics and data science.
          </motion.p>

          <motion.div
            {...fadeUp(0.3)}
            style={{ display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap" }}
          >
            <a
              href="#projects"
              style={{
                background: "var(--primary)", color: "#fff", border: "none",
                padding: "13px 28px", borderRadius: 8,
                fontWeight: 600, fontSize: "0.92rem", textDecoration: "none",
                boxShadow: "0 0 24px rgba(127,0,255,0.35)",
                transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--accent-foreground)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 0 36px rgba(127,0,255,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--primary)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 0 24px rgba(127,0,255,0.35)";
              }}
            >
              View My Work
            </a>
            <a
              href="/Olawale_Adisa_CV.pdf"
              style={{
                background: "transparent", color: "var(--text)",
                border: "1px solid var(--border)",
                padding: "13px 28px", borderRadius: 8,
                fontWeight: 600, fontSize: "0.92rem", textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 8,
                transition: "border-color 0.2s, color 0.2s, transform 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--primary-border)";
                e.currentTarget.style.color = "var(--accent-foreground)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Download CV ↓
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} style={{ marginTop: 48 }}>
            <p style={{
              fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem",
              color: "var(--muted-foreground)", letterSpacing: "0.15em",
              textTransform: "uppercase", marginBottom: 16,
            }}>
              Technologies I work with
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {techStack.map(({ icon: Icon, label }) => (
                <span key={label} title={label} style={{
                  width: 42, height: 42, borderRadius: 10,
                  background: "var(--card)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--muted-foreground)",
                  transition: "border-color 0.2s, color 0.2s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--primary-border)";
                  e.currentTarget.style.color = "var(--accent-foreground)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--muted-foreground)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
                >
                  <Icon size={20} />
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: portrait + floating code card */}
        <motion.div
          {...fadeUp(0.2)}
          style={{ position: "relative", display: "flex", justifyContent: "center" }}
        >
          <div style={{
            position: "absolute",
            width: 360, height: 360, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(127,0,255,0.35), transparent 70%)",
            filter: "blur(20px)",
          }} />
          <div style={{
            position: "relative", width: 320, height: 380,
            borderRadius: 24, overflow: "hidden",
            border: "1px solid var(--primary-border)",
          }}>
            <Image src="/portrait.png" alt="Olawale" fill style={{ objectFit: "cover" }} />
          </div>

          {/* Floating code snippet card */}
          <div style={{
            position: "absolute", bottom: -20, left: -20,
            background: "var(--card)", border: "1px solid var(--border)",
            borderRadius: 12, padding: "14px 18px",
            fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem",
            lineHeight: 1.7, boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
            maxWidth: 220,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, color: "var(--muted-foreground)" }}>
              <span>{"</> Code"}</span>
              <span style={{
                width: 6, height: 6, borderRadius: "50%", background: "#22c55e",
                marginLeft: "auto",
              }} />
            </div>
            <div style={{ color: "var(--accent-foreground)" }}>const <span style={{ color: "var(--text)" }}>developer</span> = {"{"}</div>
            <div style={{ paddingLeft: 12, color: "var(--muted-foreground)" }}>
              name: <span style={{ color: "#22c55e" }}>&apos;Olawale&apos;</span>,
            </div>
            <div style={{ paddingLeft: 12, color: "var(--muted-foreground)" }}>
              skills: [<span style={{ color: "#22c55e" }}>&apos;TS&apos;, &apos;Node&apos;, &apos;Python&apos;</span>],
            </div>
            <div style={{ paddingLeft: 12, color: "var(--muted-foreground)" }}>
              passion: <span style={{ color: "#22c55e" }}>&apos;Softwares&apos;</span>
            </div>
            <div>{"};"}</div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > div:last-child { margin-top: 60px; }
          section { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </section>
  );
}




// "use client";

// import { motion } from "framer-motion";

// const fadeUp = (delay = 0) => ({
//   initial: { opacity: 0, y: 28 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.7, delay, ease: "easeOut" as const },
// });

// export default function Hero() {
//   return (
//     <section
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         flexDirection: "column",
//         textAlign: "center",
//         padding: "140px 24px 80px",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* Background glow */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           pointerEvents: "none",
//           background: `
//             radial-gradient(
//               ellipse 60% 50% at 50% 0%,
//               rgba(127,0,255,0.18) 0%,
//               transparent 70%
//             ),
//             radial-gradient(
//               ellipse 40% 30% at 80% 80%,
//               rgba(127,0,255,0.08) 0%,
//               transparent 60%
//             )
//           `,
//         }}
//       />

//       {/* Grid */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           pointerEvents: "none",
//           backgroundImage: `
//             linear-gradient(
//               rgba(127,0,255,0.04) 1px,
//               transparent 1px
//             ),
//             linear-gradient(
//               90deg,
//               rgba(127,0,255,0.04) 1px,
//               transparent 1px
//             )
//           `,
//           backgroundSize: "60px 60px",
//           maskImage:
//             "radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 70%)",
//         }}
//       />

//       {/* Availability badge */}
//       <motion.div
//         {...fadeUp(0)}
//         style={{
//           display: "inline-flex",
//           alignItems: "center",
//           gap: 8,
//           background: "rgba(127,0,255,0.12)",
//           border: "1px solid var(--primary-border)",
//           color: "var(--accent-foreground)",
//           padding: "6px 16px",
//           borderRadius: 999,
//           fontSize: "0.78rem",
//           fontFamily: "JetBrains Mono, monospace",
//           marginBottom: 32,
//         }}
//       >
//         <span
//           style={{
//             width: 7,
//             height: 7,
//             background: "#22c55e",
//             borderRadius: "50%",
//             boxShadow: "0 0 8px #22c55e",
//             animation: "pulse-dot 2s infinite",
//             display: "inline-block",
//           }}
//         />
//         Open to new opportunities
//       </motion.div>

//       {/* Heading */}
//       <motion.h1
//         {...fadeUp(0.1)}
//         style={{
//           fontFamily: "Syne, sans-serif",
//           fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
//           fontWeight: 800,
//           lineHeight: 1.05,
//           letterSpacing: "-0.03em",
//         }}
//       >
//         Hey! I&apos;m{" "}
//         <span style={{ color: "var(--accent-foreground)" }}>Olawale</span>
//       </motion.h1>

//       {/* Professional identity */}
//       <motion.p
//         {...fadeUp(0.2)}
//         style={{
//           fontFamily: "Syne, sans-serif",
//           fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
//           fontWeight: 600,
//           color: "var(--muted-foreground)",
//           marginTop: 12,
//           letterSpacing: "0.01em",
//         }}
//       >
//         Software Engineer · Automation Builder · AI & Data Enthusiast
//       </motion.p>

//       {/* Description */}
//       <motion.p
//         {...fadeUp(0.3)}
//         style={{
//           maxWidth: 620,
//           color: "var(--muted-foreground)",
//           fontSize: "1rem",
//           marginTop: 20,
//           lineHeight: 1.7,
//         }}
//         className="font-myfont"
//       >
//         I build full-stack applications, scalable backend systems, automated
//         workflows, and AI-powered products. I&apos;m currently building{" "}
//         <span style={{ color: "var(--accent-foreground)" }}>Ayeo</span>, an
//         AI-powered student workspace, while expanding my expertise in data
//         analytics and data science.
//       </motion.p>

//       {/* CTA Buttons */}
//       <motion.div
//         {...fadeUp(0.4)}
//         style={{
//           display: "flex",
//           gap: 14,
//           marginTop: 36,
//           flexWrap: "wrap",
//           justifyContent: "center",
//         }}
//       >
//         <a
//           href="#projects"
//           style={{
//             background: "var(--primary)",
//             color: "#fff",
//             border: "none",
//             padding: "13px 30px",
//             borderRadius: 8,
//             fontWeight: 600,
//             fontSize: "0.92rem",
//             textDecoration: "none",
//             boxShadow: "0 0 24px rgba(127,0,255,0.35)",
//             transition:
//               "background 0.2s, transform 0.15s, box-shadow 0.2s",
//             display: "inline-block",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.background = "var(--accent-foreground)";
//             e.currentTarget.style.transform = "translateY(-2px)";
//             e.currentTarget.style.boxShadow =
//               "0 0 36px rgba(127,0,255,0.5)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.background = "var(--primary)";
//             e.currentTarget.style.transform = "translateY(0)";
//             e.currentTarget.style.boxShadow =
//               "0 0 24px rgba(127,0,255,0.35)";
//           }}
//         >
//           View My Work
//         </a>

//         <a
//           href="#contact"
//           style={{
//             background: "transparent",
//             color: "var(--text)",
//             border: "1px solid var(--border)",
//             padding: "13px 30px",
//             borderRadius: 8,
//             fontWeight: 600,
//             fontSize: "0.92rem",
//             textDecoration: "none",
//             transition:
//               "border-color 0.2s, color 0.2s, transform 0.15s",
//             display: "inline-block",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.borderColor = "var(--primary-border)";
//             e.currentTarget.style.color = "var(--accent-foreground)";
//             e.currentTarget.style.transform = "translateY(-2px)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.borderColor = "var(--border)";
//             e.currentTarget.style.color = "var(--text)";
//             e.currentTarget.style.transform = "translateY(0)";
//           }}
//         >
//           Get in Touch
//         </a>
//       </motion.div>

//       {/* Scroll indicator */}
//       <motion.div
//         {...fadeUp(0.6)}
//         style={{
//           marginTop: 70,
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           gap: 8,
//           color: "var(--muted-foreground)",
//           fontSize: "0.75rem",
//           fontFamily: "JetBrains Mono, monospace",
//         }}
//       >
//         <div
//           style={{
//             width: 1,
//             height: 50,
//             background:
//               "linear-gradient(var(--primary), transparent)",
//             animation: "scrollLine 2s infinite",
//           }}
//         />
//         scroll
//       </motion.div>

//       <style>{`
//         @keyframes scrollLine {
//           0% {
//             opacity: 0;
//             transform: scaleY(0);
//             transform-origin: top;
//           }

//           50% {
//             opacity: 1;
//             transform: scaleY(1);
//           }

//           100% {
//             opacity: 0;
//             transform: scaleY(1);
//             transform-origin: bottom;
//           }
//         }

//         @keyframes pulse-dot {
//           0%, 100% {
//             opacity: 1;
//           }

//           50% {
//             opacity: 0.3;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

