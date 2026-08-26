"use client";
import Reveal from "./Reveal";

// const experiences = [
//   {
//     year: "2024 – Present",
//     role: "Founder & Backend Engineer",
//     company: "Timely · Social Workspace Platform",
//     desc: "Solo-building a production-grade platform for Nigerian university students. Designed a 1,740-line PostgreSQL schema, TypeScript/Express backend with Prisma and raw pg, a React Native mobile app, and integrations with Paystack, Cloudinary, and Gemini AI.",
//     tags: ["TypeScript", "PostgreSQL", "React Native", "Redis"],
//   },
//   {
//     year: "2024 – Present",
//     role: "Freelance Backend Developer",
//     company: "Fiverr · Upwork",
//     desc: "Building production REST APIs for clients — auth, real-time features, caching, and full documentation. Stack: Node.js, Express, PostgreSQL, Redis, BullMQ, Swagger, Socket.io.",
//     tags: ["Node.js", "Express", "Redis", "Swagger"],
//   },
//   {
//     year: "2022 – Present",
//     role: "CS Education Student",
//     company: "University of Ilorin, Nigeria",
//     desc: "Studying Computer Science Education with a deep interest in algorithms, complexity theory, and how technology intersects with teaching. Targeting an MSc abroad (Edinburgh / KTH) as the next step.",
//     tags: ["Algorithms", "CS Theory", "Education"],
//     gray: true,
//   },
// ];


const experiences = [
  {
    year: "2023 - Present",
    role: "B.Sc. (Ed.) Computer Science Student",
    company: "University of Ilorin · Nigeria",
    desc: "Studying Computer Science Education while developing practical expertise in software engineering, databases, algorithms, web development, backend systems, and educational technology through independent projects.",
    tags: [
      "Computer Science",
      "Software Engineering",
      "Algorithms",
      "Education Technology",
    ],
    gray: true,
  },

  {
    year: "2024 - Present",
    role: "Independent Software Developer",
    company: "Personal Projects",
    desc: "Designing and building full-stack applications and backend systems, working across database architecture, REST APIs, authentication, caching, background jobs, real-time communication, web applications, and mobile development.",
    tags: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Next.js",
    ],
  },

  {
    year: "2025 - Present",
    role: "Backend & API Engineer",
    company: "Independent Engineering Projects",
    desc: "Building production-oriented backend systems with secure authentication, relational data modeling, caching, background processing, file uploads, real-time features, and comprehensive API documentation.",
    tags: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "JWT",
      "BullMQ",
      "Swagger",
    ],
  },

  {
    year: "2026 – Present",
    role: "Founder & Software Engineer",
    company: "Ayeo Lab · AI Student Workspace",
    desc: "Building Ayeo, an AI-powered student workspace designed to help university students learn, study, organize their academic work, and become more productive through AI-powered tools, projects, communities, and collaboration.",
    tags: [
      "Python",
      "FastAPI",
      "Next.js",
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "AI",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
        {"// where I've been"}
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
        Experience
      </h2>

      <Reveal style={{ marginTop: 40, display: "flex", flexDirection: "column" }}>
        {experiences.map((exp, i) => (
          <div
            key={i}
            style={{
              display: "grid", gridTemplateColumns: "110px 1fr",
              gap: "0 32px", position: "relative",
              paddingBottom: i < experiences.length - 1 ? 40 : 0,
            }}
          >
            {/* Year */}
            <p style={{
              paddingTop: 6, fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.78rem", color: "var(--accent-foreground)", textAlign: "right",
            }}>
              {exp.year.split(" – ").map((part, j) => <span key={j} style={{ display: "block" }}>{part}{j === 0 ? " –" : ""}</span>)}
            </p>

            {/* Line & dot */}
            {i < experiences.length - 1 && (
              <div style={{
                position: "absolute", left: 110, top: 0, bottom: 0, width: 1,
                background: "linear-gradient(var(--primary-border), transparent)",
              }} />
            )}
            <div style={{
              position: "absolute", left: 106, top: 6,
              width: 9, height: 9, background: "var(--primary)",
              borderRadius: "50%", boxShadow: "0 0 12px var(--primary)",
            }} />

            {/* Card */}
            <div
              style={{
                background: "var(--card)", border: "1px solid var(--border)",
                borderRadius: 12, padding: "20px 24px",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--primary-border)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem" }}>{exp.role}</p>
              <p style={{ color: "var(--accent-foreground)", fontSize: "0.8rem", fontFamily: "JetBrains Mono, monospace", margin: "4px 0 10px" }}>
                {exp.company}
              </p>
              <p style={{ color: "var(--muted-foreground)", fontSize: "0.87rem", lineHeight: 1.7 }}>{exp.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                {exp.tags.map((tag) => (
                  <span key={tag} style={{
                    background: exp.gray ? "var(--surface-muted)" : "var(--accent)",
                    border: `1px solid ${exp.gray ? "var(--border)" : "var(--primary-border)"}`,
                    color: exp.gray ? "var(--muted-foreground)" : "var(--accent-foreground)",
                    padding: "3px 11px", borderRadius: 999,
                    fontSize: "0.73rem", fontFamily: "JetBrains Mono, monospace",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </Reveal>

      <style>{`
        @media (max-width: 768px) {
          #experience { padding: 70px 24px !important; }
          #experience > div:last-child > div { grid-template-columns: 80px 1fr !important; }
        }
      `}</style>
    </section>
  );
}



// "use client";
// import Reveal from "./Reveal";


// const experiences = [
//   {
//     year: "2023 - Present",
//     role: "B.Sc. (Ed.) Computer Science Student",
//     company: "University of Ilorin · Nigeria",
//     desc: "Studying Computer Science Education while developing practical expertise in software engineering, databases, algorithms, web development, backend systems, and educational technology through independent projects.",
//     tags: [
//       "Computer Science",
//       "Software Engineering",
//       "Algorithms",
//       "Education Technology",
//     ],
//     gray: true,
//   },

//   {
//     year: "2024 - Present",
//     role: "Independent Software Developer",
//     company: "Personal Projects",
//     desc: "Designing and building full-stack applications and backend systems, working across database architecture, REST APIs, authentication, caching, background jobs, real-time communication, web applications, and mobile development.",
//     tags: [
//       "TypeScript",
//       "Node.js",
//       "PostgreSQL",
//       "Redis",
//       "Next.js",
//     ],
//   },

//   {
//     year: "2025 - Present",
//     role: "Backend & API Engineer",
//     company: "Independent Engineering Projects",
//     desc: "Building production-oriented backend systems with secure authentication, relational data modeling, caching, background processing, file uploads, real-time features, and comprehensive API documentation.",
//     tags: [
//       "Node.js",
//       "Express.js",
//       "PostgreSQL",
//       "Redis",
//       "JWT",
//       "BullMQ",
//       "Swagger",
//     ],
//   },

//   {
//     year: "2026 – Present",
//     role: "Founder & Software Engineer",
//     company: "Ayeo Lab · AI Student Workspace",
//     desc: "Building Ayeo, an AI-powered student workspace designed to help university students learn, study, organize their academic work, and become more productive through AI-powered tools, projects, communities, and collaboration.",
//     tags: [
//       "Python",
//       "FastAPI",
//       "Next.js",
//       "React Native",
//       "TypeScript",
//       "PostgreSQL",
//       "Redis",
//       "AI",
//     ],
//   },
// ];

// export default function Experience() {
//   return (
//     <section id="experience" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
//       <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--purple-light)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//         {"// where I've been"}
//       </p>
//       <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
//         Experience
//       </h2>

//       <Reveal style={{ marginTop: 40, display: "flex", flexDirection: "column" }}>
//         {experiences.map((exp, i) => (
//           <div
//             key={i}
//             style={{
//               display: "grid", gridTemplateColumns: "110px 1fr",
//               gap: "0 32px", position: "relative",
//               paddingBottom: i < experiences.length - 1 ? 40 : 0,
//             }}
//           >
//             {/* Year */}
//             <p style={{
//               paddingTop: 6, fontFamily: "JetBrains Mono, monospace",
//               fontSize: "0.78rem", color: "var(--purple-light)", textAlign: "right",
//             }}>
//               {exp.year.split(" – ").map((part, j) => <span key={j} style={{ display: "block" }}>{part}{j === 0 ? " –" : ""}</span>)}
//             </p>

//             {/* Line & dot */}
//             {i < experiences.length - 1 && (
//               <div style={{
//                 position: "absolute", left: 110, top: 0, bottom: 0, width: 1,
//                 background: "linear-gradient(var(--purple-border), transparent)",
//               }} />
//             )}
//             <div style={{
//               position: "absolute", left: 106, top: 6,
//               width: 9, height: 9, background: "var(--purple)",
//               borderRadius: "50%", boxShadow: "0 0 12px var(--purple)",
//             }} />

//             {/* Card */}
//             <div
//               style={{
//                 background: "var(--card)", border: "1px solid var(--card-border)",
//                 borderRadius: 12, padding: "20px 24px",
//                 transition: "border-color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--purple-border)")}
//               onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--card-border)")}
//             >
//               <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem" }}>{exp.role}</p>
//               <p style={{ color: "var(--purple-light)", fontSize: "0.8rem", fontFamily: "JetBrains Mono, monospace", margin: "4px 0 10px" }}>
//                 {exp.company}
//               </p>
//               <p style={{ color: "var(--muted)", fontSize: "0.87rem", lineHeight: 1.7 }}>{exp.desc}</p>
//               <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
//                 {exp.tags.map((tag) => (
//                   <span key={tag} style={{
//                     background: exp.gray ? "rgba(255,255,255,0.04)" : "rgba(127,0,255,0.1)",
//                     border: `1px solid ${exp.gray ? "var(--card-border)" : "var(--purple-border)"}`,
//                     color: exp.gray ? "var(--muted)" : "var(--purple-light)",
//                     padding: "3px 11px", borderRadius: 999,
//                     fontSize: "0.73rem", fontFamily: "JetBrains Mono, monospace",
//                   }}>
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ))}
//       </Reveal>

//       <style>{`
//         @media (max-width: 768px) {
//           #experience { padding: 70px 24px !important; }
//           #experience > div:last-child > div { grid-template-columns: 80px 1fr !important; }
//         }
//       `}</style>
//     </section>
//   );
// }
