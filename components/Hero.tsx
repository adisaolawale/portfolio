"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "140px 24px 80px",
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
            radial-gradient(
              ellipse 60% 50% at 50% 0%,
              rgba(127,0,255,0.18) 0%,
              transparent 70%
            ),
            radial-gradient(
              ellipse 40% 30% at 80% 80%,
              rgba(127,0,255,0.08) 0%,
              transparent 60%
            )
          `,
        }}
      />

      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: `
            linear-gradient(
              rgba(127,0,255,0.04) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(127,0,255,0.04) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 70%)",
        }}
      />

      {/* Availability badge */}
      <motion.div
        {...fadeUp(0)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(127,0,255,0.12)",
          border: "1px solid var(--purple-border)",
          color: "var(--purple-light)",
          padding: "6px 16px",
          borderRadius: 999,
          fontSize: "0.78rem",
          fontFamily: "JetBrains Mono, monospace",
          marginBottom: 32,
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            background: "#22c55e",
            borderRadius: "50%",
            boxShadow: "0 0 8px #22c55e",
            animation: "pulse-dot 2s infinite",
            display: "inline-block",
          }}
        />
        Open to new opportunities
      </motion.div>

      {/* Heading */}
      <motion.h1
        {...fadeUp(0.1)}
        style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
        }}
      >
        Hey! I&apos;m{" "}
        <span style={{ color: "var(--purple-light)" }}>Olawale</span>
      </motion.h1>

      {/* Professional identity */}
      <motion.p
        {...fadeUp(0.2)}
        style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          fontWeight: 600,
          color: "var(--muted)",
          marginTop: 12,
          letterSpacing: "0.01em",
        }}
      >
        Software Engineer · Automation Builder · AI & Data Enthusiast
      </motion.p>

      {/* Description */}
      <motion.p
        {...fadeUp(0.3)}
        style={{
          maxWidth: 620,
          color: "var(--muted)",
          fontSize: "1rem",
          marginTop: 20,
          lineHeight: 1.7,
        }}
        className="font-myfont"
      >
        I build full-stack applications, scalable backend systems, automated
        workflows, and AI-powered products. I&apos;m currently building{" "}
        <span style={{ color: "var(--purple-light)" }}>Ayeo</span>, an
        AI-powered student workspace, while expanding my expertise in data
        analytics and data science.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        {...fadeUp(0.4)}
        style={{
          display: "flex",
          gap: 14,
          marginTop: 36,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <a
          href="#projects"
          style={{
            background: "var(--purple)",
            color: "#fff",
            border: "none",
            padding: "13px 30px",
            borderRadius: 8,
            fontWeight: 600,
            fontSize: "0.92rem",
            textDecoration: "none",
            boxShadow: "0 0 24px rgba(127,0,255,0.35)",
            transition:
              "background 0.2s, transform 0.15s, box-shadow 0.2s",
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--purple-light)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 0 36px rgba(127,0,255,0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--purple)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 0 24px rgba(127,0,255,0.35)";
          }}
        >
          View My Work
        </a>

        <a
          href="#contact"
          style={{
            background: "transparent",
            color: "var(--text)",
            border: "1px solid var(--card-border)",
            padding: "13px 30px",
            borderRadius: 8,
            fontWeight: 600,
            fontSize: "0.92rem",
            textDecoration: "none",
            transition:
              "border-color 0.2s, color 0.2s, transform 0.15s",
            display: "inline-block",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--purple-border)";
            e.currentTarget.style.color = "var(--purple-light)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--card-border)";
            e.currentTarget.style.color = "var(--text)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Get in Touch
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        {...fadeUp(0.6)}
        style={{
          marginTop: 70,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          color: "var(--muted)",
          fontSize: "0.75rem",
          fontFamily: "JetBrains Mono, monospace",
        }}
      >
        <div
          style={{
            width: 1,
            height: 50,
            background:
              "linear-gradient(var(--purple), transparent)",
            animation: "scrollLine 2s infinite",
          }}
        />
        scroll
      </motion.div>

      <style>{`
        @keyframes scrollLine {
          0% {
            opacity: 0;
            transform: scaleY(0);
            transform-origin: top;
          }

          50% {
            opacity: 1;
            transform: scaleY(1);
          }

          100% {
            opacity: 0;
            transform: scaleY(1);
            transform-origin: bottom;
          }
        }

        @keyframes pulse-dot {
          0%, 100% {
            opacity: 1;
          }

          50% {
            opacity: 0.3;
          }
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
//         display: "flex", alignItems: "center", justifyContent: "center",
//         flexDirection: "column", textAlign: "center",
//         padding: "140px 24px 80px",
//         position: "relative", overflow: "hidden",
//       }}
//     >
//       {/* Background glow */}
//       <div style={{
//         position: "absolute", inset: 0, pointerEvents: "none",
//         background: `
//           radial-gradient(ellipse 60% 50% at 50% 0%, rgba(127,0,255,0.18) 0%, transparent 70%),
//           radial-gradient(ellipse 40% 30% at 80% 80%, rgba(127,0,255,0.08) 0%, transparent 60%)
//         `,
//       }} />

//       {/* Grid */}
//       <div style={{
//         position: "absolute", inset: 0, pointerEvents: "none",
//         backgroundImage: `
//           linear-gradient(rgba(127,0,255,0.04) 1px, transparent 1px),
//           linear-gradient(90deg, rgba(127,0,255,0.04) 1px, transparent 1px)
//         `,
//         backgroundSize: "60px 60px",
//         maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 70%)",
//       }} />

//       {/* Available badge */}
//       <motion.div {...fadeUp(0)} style={{
//         display: "inline-flex", alignItems: "center", gap: 8,
//         background: "rgba(127,0,255,0.12)",
//         border: "1px solid var(--purple-border)",
//         color: "var(--purple-light)",
//         padding: "6px 16px", borderRadius: 999,
//         fontSize: "0.78rem", fontFamily: "JetBrains Mono, monospace",
//         marginBottom: 32,
//       }}>
//         <span style={{
//           width: 7, height: 7, background: "#22c55e",
//           borderRadius: "50%", boxShadow: "0 0 8px #22c55e",
//           animation: "pulse-dot 2s infinite",
//           display: "inline-block",
//         }} />
//         Available for new Projects
//       </motion.div>

//       {/* Heading */}
//       <motion.h1 {...fadeUp(0.1)} style={{
//         fontFamily: "Syne, sans-serif",
//         fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
//         fontWeight: 800, lineHeight: 1.05,
//         letterSpacing: "-0.03em",
//       }}>
//         Hey! I&apos;m{" "}
//         <span style={{ color: "var(--purple-light)" }}>Olawale</span>
//       </motion.h1>

//       <motion.p {...fadeUp(0.2)} style={{
//         fontFamily: "Syne, sans-serif",
//         fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
//         fontWeight: 600, color: "var(--muted)",
//         marginTop: 12, letterSpacing: "0.01em",
//       }}>
//         Backend Engineer · Fullstack Developer
//       </motion.p>

//       <motion.p {...fadeUp(0.3)} style={{
//         maxWidth: 560, color: "var(--muted)",
//         fontSize: "1rem", marginTop: 20, lineHeight: 1.7,
//       }} className="font-myfont">
//         I build production-grade systems and elegant digital experiences.
//         From scalable REST APIs to full-stack platforms, I bring ideas to life
//         with clean, purposeful code.
//       </motion.p>

//       {/* CTA Buttons */}
//       <motion.div {...fadeUp(0.4)} style={{
//         display: "flex", gap: 14, marginTop: 36,
//         flexWrap: "wrap", justifyContent: "center",
//       }}>
//         <a
//           href="#projects"
//           style={{
//             background: "var(--purple)", color: "#fff", border: "none",
//             padding: "13px 30px", borderRadius: 8,
//             fontWeight: 600, fontSize: "0.92rem",
//             textDecoration: "none",
//             boxShadow: "0 0 24px rgba(127,0,255,0.35)",
//             transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
//             display: "inline-block",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.background = "var(--purple-light)";
//             e.currentTarget.style.transform = "translateY(-2px)";
//             e.currentTarget.style.boxShadow = "0 0 36px rgba(127,0,255,0.5)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.background = "var(--purple)";
//             e.currentTarget.style.transform = "translateY(0)";
//             e.currentTarget.style.boxShadow = "0 0 24px rgba(127,0,255,0.35)";
//           }}
//         >
//           View My Work
//         </a>
//         <a
//           href="#contact"
//           style={{
//             background: "transparent", color: "var(--text)",
//             border: "1px solid var(--card-border)",
//             padding: "13px 30px", borderRadius: 8,
//             fontWeight: 600, fontSize: "0.92rem",
//             textDecoration: "none",
//             transition: "border-color 0.2s, color 0.2s, transform 0.15s",
//             display: "inline-block",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.borderColor = "var(--purple-border)";
//             e.currentTarget.style.color = "var(--purple-light)";
//             e.currentTarget.style.transform = "translateY(-2px)";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.borderColor = "var(--card-border)";
//             e.currentTarget.style.color = "var(--text)";
//             e.currentTarget.style.transform = "translateY(0)";
//           }}
//         >
//           Get in Touch
//         </a>
//       </motion.div>

//       {/* Scroll indicator */}
//       <motion.div {...fadeUp(0.6)} style={{
//         marginTop: 70, display: "flex", flexDirection: "column",
//         alignItems: "center", gap: 8,
//         color: "var(--muted)", fontSize: "0.75rem",
//         fontFamily: "JetBrains Mono, monospace",
//       }}>
//         <div style={{
//           width: 1, height: 50,
//           background: "linear-gradient(var(--purple), transparent)",
//           animation: "scrollLine 2s infinite",
//         }} />
//         scroll
//       </motion.div>

//       <style>{`
//         @keyframes scrollLine {
//           0%   { opacity: 0; transform: scaleY(0); transform-origin: top; }
//           50%  { opacity: 1; transform: scaleY(1); }
//           100% { opacity: 0; transform: scaleY(1); transform-origin: bottom; }
//         }
//         @keyframes pulse-dot {
//           0%, 100% { opacity: 1; } 50% { opacity: 0.3; }
//         }
//       `}</style>
//     </section>
//   );
// }
