"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import {
  SiTypescript, SiNodedotjs, SiPostgresql, SiNextdotjs,
  SiReact, SiRedis, SiPython, SiDocker, SiGit,
} from "react-icons/si";

// Self-rated proficiency — adjust these to taste.
const mastery = [
  { icon: SiTypescript, name: "TypeScript", pct: 90 },
  { icon: SiNodedotjs, name: "Node.js / Express", pct: 90 },
  { icon: SiPostgresql, name: "PostgreSQL", pct: 85 },
  { icon: SiNextdotjs, name: "Next.js", pct: 80 },
  { icon: SiReact, name: "React Native", pct: 75 },
  { icon: SiRedis, name: "Redis", pct: 80 },
  { icon: SiPython, name: "Python", pct: 65 },
  { icon: SiDocker, name: "Docker", pct: 70 },
  { icon: SiGit, name: "Git · GitHub", pct: 85 },
];

const toolkit = [
  {
    cat: "Backend", catSub: "Engineering",
    tags: ["Python", "FastAPI", "Node.js", "Express.js", "TypeScript", "REST APIs", "WebSockets", "Background Jobs"],
  },
  {
    cat: "Frontend", catSub: "& Mobile",
    tags: ["Next.js", "React", "React Native", "Expo", "TypeScript", "Tailwind CSS", "Responsive UI", "Component Design"],
    gray: [6, 7],
  },
  {
    cat: "Databases", catSub: "& Data",
    tags: ["PostgreSQL", "Prisma", "Redis", "SQL", "Database Design", "Data Modeling", "NumPy", "Pandas"],
  },
  {
    cat: "Data", catSub: "Analytics & Science",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Cleaning", "Exploratory Analysis", "Data Visualization"],
    gray: [0, 6, 7],
  },
  {
    cat: "AI", catSub: "& Integrations",
    tags: ["AI APIs", "Gemini", "LLM Integration", "Prompt Engineering", "AI Features", "Paystack", "Cloudinary", "Nodemailer"],
    gray: [5, 6, 7],
  },
  {
    cat: "Automation", catSub: "& Workflows",
    tags: ["Workflow Automation", "API Integrations", "Cron Jobs", "BullMQ", "Node Cron", "Background Processing", "Webhooks", "Process Automation"],
  },
  {
    cat: "DevOps", catSub: "& Deployment",
    tags: ["Git", "GitHub", "Docker", "Vercel", "Render", "Redis", "Postman", "Swagger"],
    gray: [3, 4, 6, 7],
  },
  {
    cat: "Architecture", catSub: "& Security",
    tags: ["System Design", "JWT", "OAuth", "RBAC", "Authentication", "Authorization", "Caching", "API Design"],
  },
];

function MasteryBar({ icon: Icon, name, pct }: { icon: React.ElementType; name: string; pct: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.88rem", fontWeight: 600 }}>
          <Icon size={16} color="var(--accent-foreground)" />
          {name}
        </span>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
          {pct}%
        </span>
      </div>
      <div style={{ height: 6, borderRadius: 999, background: "var(--surface-muted)", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 999,
          background: "linear-gradient(90deg, var(--primary), var(--accent-foreground))",
          width: visible ? `${pct}%` : "0%",
          transition: "width 1s ease",
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>
          {"// what I work with"}
        </p>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", textAlign: "center" }}>
          Technologies I Master
        </h2>

        <Reveal className="mastery-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: "32px 40px", marginTop: 48,
        }}>
          {mastery.map((s) => <MasteryBar key={s.name} {...s} />)}
        </Reveal>
      </div>

      {/* Full toolkit */}
      <div className="toolkit-panel" style={{
        background: "var(--bg2)", borderRadius: 24, padding: "60px",
        maxWidth: 1200, margin: "60px auto 0",
      }}>
        <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
          {"// the full toolkit"}
        </p>
        <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Everything Else I Work With
        </h3>

        <Reveal className="toolkit-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20, marginTop: 32,
        }}>
          {toolkit.map((s, i) => (
            <div
              key={i}
              style={{
                background: "var(--bg3)", border: "1px solid var(--border)",
                borderRadius: 14, padding: 24,
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary-border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 }}>
                <span style={{ color: "var(--accent-foreground)" }}>{s.cat}</span> {s.catSub}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.tags.map((tag, j) => {
                  const isGray = s.gray?.includes(j);
                  return (
                    <span key={j} style={{
                      background: isGray ? "var(--surface-muted)" : "var(--accent)",
                      border: `1px solid ${isGray ? "var(--border)" : "var(--primary-border)"}`,
                      color: isGray ? "var(--muted-foreground)" : "var(--accent-foreground)",
                      padding: "4px 12px", borderRadius: 999,
                      fontSize: "0.74rem", fontFamily: "JetBrains Mono, monospace",
                    }}>
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .mastery-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .toolkit-grid { grid-template-columns: repeat(2, 1fr) !important; }
          #skills { padding: 80px 32px !important; }
          .toolkit-panel { padding: 44px 32px !important; }
        }
        @media (max-width: 600px) {
          .mastery-grid { grid-template-columns: 1fr !important; }
          .toolkit-grid { grid-template-columns: 1fr !important; }
          #skills { padding: 70px 20px !important; }
          .toolkit-panel { padding: 32px 20px !important; }
        }
      `}</style>
    </section>
  );
}




// "use client";
// import { useEffect, useRef, useState } from "react";
// import Reveal from "./Reveal";
// import {
//   SiTypescript, SiNodedotjs, SiPostgresql, SiNextdotjs,
//   SiReact, SiRedis, SiPython, SiDocker, SiGit,
// } from "react-icons/si";

// // Self-rated proficiency — adjust these to taste.
// const mastery = [
//   { icon: SiTypescript, name: "TypeScript", pct: 90 },
//   { icon: SiNodedotjs, name: "Node.js / Express", pct: 90 },
//   { icon: SiPostgresql, name: "PostgreSQL", pct: 85 },
//   { icon: SiNextdotjs, name: "Next.js", pct: 80 },
//   { icon: SiReact, name: "React Native", pct: 75 },
//   { icon: SiRedis, name: "Redis", pct: 80 },
//   { icon: SiPython, name: "Python", pct: 65 },
//   { icon: SiDocker, name: "Docker", pct: 70 },
//   { icon: SiGit, name: "Git · GitHub", pct: 85 },
// ];

// const toolkit = [
//   {
//     cat: "Backend", catSub: "Engineering",
//     tags: ["Python", "FastAPI", "Node.js", "Express.js", "TypeScript", "REST APIs", "WebSockets", "Background Jobs"],
//   },
//   {
//     cat: "Frontend", catSub: "& Mobile",
//     tags: ["Next.js", "React", "React Native", "Expo", "TypeScript", "Tailwind CSS", "Responsive UI", "Component Design"],
//     gray: [6, 7],
//   },
//   {
//     cat: "Databases", catSub: "& Data",
//     tags: ["PostgreSQL", "Prisma", "Redis", "SQL", "Database Design", "Data Modeling", "NumPy", "Pandas"],
//   },
//   {
//     cat: "Data", catSub: "Analytics & Science",
//     tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Cleaning", "Exploratory Analysis", "Data Visualization"],
//     gray: [0, 6, 7],
//   },
//   {
//     cat: "AI", catSub: "& Integrations",
//     tags: ["AI APIs", "Gemini", "LLM Integration", "Prompt Engineering", "AI Features", "Paystack", "Cloudinary", "Nodemailer"],
//     gray: [5, 6, 7],
//   },
//   {
//     cat: "Automation", catSub: "& Workflows",
//     tags: ["Workflow Automation", "API Integrations", "Cron Jobs", "BullMQ", "Node Cron", "Background Processing", "Webhooks", "Process Automation"],
//   },
//   {
//     cat: "DevOps", catSub: "& Deployment",
//     tags: ["Git", "GitHub", "Docker", "Vercel", "Render", "Redis", "Postman", "Swagger"],
//     gray: [3, 4, 6, 7],
//   },
//   {
//     cat: "Architecture", catSub: "& Security",
//     tags: ["System Design", "JWT", "OAuth", "RBAC", "Authentication", "Authorization", "Caching", "API Design"],
//   },
// ];

// function MasteryBar({ icon: Icon, name, pct }: { icon: React.ElementType; name: string; pct: number }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) setVisible(true); },
//       { threshold: 0.3 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);

//   return (
//     <div ref={ref}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
//         <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.88rem", fontWeight: 600 }}>
//           <Icon size={16} color="var(--accent-foreground)" />
//           {name}
//         </span>
//         <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
//           {pct}%
//         </span>
//       </div>
//       <div style={{ height: 6, borderRadius: 999, background: "var(--surface-muted)", overflow: "hidden" }}>
//         <div style={{
//           height: "100%", borderRadius: 999,
//           background: "linear-gradient(90deg, var(--primary), var(--accent-foreground))",
//           width: visible ? `${pct}%` : "0%",
//           transition: "width 1s ease",
//         }} />
//       </div>
//     </div>
//   );
// }

// export default function Skills() {
//   return (
//     <section id="skills" style={{ padding: "100px 60px" }}>
//       <div style={{ maxWidth: 1200, margin: "0 auto" }}>
//         <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>
//           {"// what I work with"}
//         </p>
//         <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", textAlign: "center" }}>
//           Technologies I Master
//         </h2>

//         <Reveal style={{
//           display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
//           gap: "32px 40px", marginTop: 48,
//         }}>
//           {mastery.map((s) => <MasteryBar key={s.name} {...s} />)}
//         </Reveal>
//       </div>

//       {/* Full toolkit */}
//       <div style={{
//         background: "var(--bg2)", borderRadius: 24, padding: "60px",
//         maxWidth: 1200, margin: "60px auto 0",
//       }}>
//         <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//           {"// the full toolkit"}
//         </p>
//         <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
//           Everything Else I Work With
//         </h3>

//         <Reveal style={{
//           display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
//           gap: 20, marginTop: 32,
//         }}>
//           {toolkit.map((s, i) => (
//             <div
//               key={i}
//               style={{
//                 background: "var(--bg3)", border: "1px solid var(--border)",
//                 borderRadius: 14, padding: 24,
//                 transition: "border-color 0.2s, transform 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary-border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
//               }}
//               onMouseLeave={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
//               }}
//             >
//               <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 }}>
//                 <span style={{ color: "var(--accent-foreground)" }}>{s.cat}</span> {s.catSub}
//               </p>
//               <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//                 {s.tags.map((tag, j) => {
//                   const isGray = s.gray?.includes(j);
//                   return (
//                     <span key={j} style={{
//                       background: isGray ? "var(--surface-muted)" : "var(--accent)",
//                       border: `1px solid ${isGray ? "var(--border)" : "var(--primary-border)"}`,
//                       color: isGray ? "var(--muted-foreground)" : "var(--accent-foreground)",
//                       padding: "4px 12px", borderRadius: 999,
//                       fontSize: "0.74rem", fontFamily: "JetBrains Mono, monospace",
//                     }}>
//                       {tag}
//                     </span>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </Reveal>
//       </div>

//       <style>{`
//         @media (max-width: 900px) {
//           #skills > div:first-child > div:last-child { grid-template-columns: 1fr !important; }
//           #skills > div:last-child > div:last-child { grid-template-columns: 1fr !important; }
//           #skills { padding: 70px 24px !important; }
//           #skills > div:last-child { padding: 36px 24px !important; }
//         }
//       `}</style>
//     </section>
//   );
// }



// "use client";
// import Reveal from "./Reveal";

// // const skills = [
// //   {
// //     cat: "Backend", catSub: "Engineering",
// //     tags: ["Node.js", "Express", "TypeScript", "REST APIs", "Socket.io", "BullMQ", "Node Cron"],
// //   },
// //   {
// //     cat: "Databases", catSub: "& Storage",
// //     tags: ["PostgreSQL", "Prisma", "Redis", "Neon", "Upstash", "Cloudinary"],
// //   },
// //   {
// //     cat: "Frontend", catSub: "& Mobile",
// //     tags: ["React Native", "Next.js", "Tailwind CSS", "React", "HTML/CSS"],
// //     gray: [3, 4],
// //   },
// //   {
// //     cat: "DevOps", catSub: "& Tools",
// //     tags: ["Git · GitHub", "Docker", "Vercel", "Render", "Postman", "Swagger"],
// //     gray: [2, 3, 4],
// //   },
// //   {
// //     cat: "Integrations", catSub: "& APIs",
// //     tags: ["Paystack", "Gemini AI", "Nodemailer", "JWT", "OAuth"],
// //     gray: [2, 3, 4],
// //   },
// //   {
// //     cat: "Architecture", catSub: "& Design",
// //     tags: ["RBAC", "Monolith", "System Design", "DB Schema", "Caching"],
// //     gray: [2, 3, 4],
// //   },
// // ];



// const skills = [
//   {
//     cat: "Backend",
//     catSub: "Engineering",
//     tags: [
//       "Python",
//       "FastAPI",
//       "Node.js",
//       "Express.js",
//       "TypeScript",
//       "REST APIs",
//       "WebSockets",
//       "Background Jobs",
//     ],
//   },

//   {
//     cat: "Frontend",
//     catSub: "& Mobile",
//     tags: [
//       "Next.js",
//       "React",
//       "React Native",
//       "Expo",
//       "TypeScript",
//       "Tailwind CSS",
//       "Responsive UI",
//       "Component Design",
//     ],
//     gray: [6, 7],
//   },

//   {
//     cat: "Databases",
//     catSub: "& Data",
//     tags: [
//       "PostgreSQL",
//       "Prisma",
//       "Redis",
//       "SQL",
//       "Database Design",
//       "Data Modeling",
//       "NumPy",
//       "Pandas",
//     ],
//   },

//   {
//     cat: "Data",
//     catSub: "Analytics & Science",
//     tags: [
//       "Python",
//       "Pandas",
//       "NumPy",
//       "Matplotlib",
//       "Seaborn",
//       "Data Cleaning",
//       "Exploratory Analysis",
//       "Data Visualization",
//     ],
//     gray: [0, 6, 7],
//   },

//   {
//     cat: "AI",
//     catSub: "& Integrations",
//     tags: [
//       "AI APIs",
//       "Gemini",
//       "LLM Integration",
//       "Prompt Engineering",
//       "AI Features",
//       "Paystack",
//       "Cloudinary",
//       "Nodemailer",
//     ],
//     gray: [5, 6, 7],
//   },

//   {
//     cat: "Automation",
//     catSub: "& Workflows",
//     tags: [
//       "Workflow Automation",
//       "API Integrations",
//       "Cron Jobs",
//       "BullMQ",
//       "Node Cron",
//       "Background Processing",
//       "Webhooks",
//       "Process Automation",
//     ],
//   },

//   {
//     cat: "DevOps",
//     catSub: "& Deployment",
//     tags: [
//       "Git",
//       "GitHub",
//       "Docker",
//       "Vercel",
//       "Render",
//       "Redis",
//       "Postman",
//       "Swagger",
//     ],
//     gray: [3, 4, 6, 7],
//   },

//   {
//     cat: "Architecture",
//     catSub: "& Security",
//     tags: [
//       "System Design",
//       "JWT",
//       "OAuth",
//       "RBAC",
//       "Authentication",
//       "Authorization",
//       "Caching",
//       "API Design",
//     ],
//   },
// ];

// export default function Skills() {
//   return (
//     <section id="skills" style={{ padding: "100px 60px" }}>
//       <div style={{
//         background: "var(--bg2)", borderRadius: 24, padding: "60px",
//         maxWidth: 1200, margin: "0 auto",
//       }}>
//         <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//           {"// what I work with"}
//         </p>
//         <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
//           Skills & Technologies
//         </h2>

//         <Reveal style={{
//           display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
//           gap: 20, marginTop: 40,
//         }}>
//           {skills.map((s, i) => (
//             <div
//               key={i}
//               style={{
//                 background: "var(--bg3)", border: "1px solid var(--border)",
//                 borderRadius: 14, padding: 24,
//                 transition: "border-color 0.2s, transform 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary-border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
//               }}
//               onMouseLeave={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
//               }}
//             >
//               <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 }}>
//                 <span style={{ color: "var(--accent-foreground)" }}>{s.cat}</span> {s.catSub}
//               </p>
//               <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
//                 {s.tags.map((tag, j) => {
//                   const isGray = s.gray?.includes(j);
//                   return (
//                     <span key={j} style={{
//                       background: isGray ? "var(--surface-muted)" : "var(--accent)",
//                       border: `1px solid ${isGray ? "var(--border)" : "var(--primary-border)"}`,
//                       color: isGray ? "var(--muted-foreground)" : "var(--accent-foreground)",
//                       padding: "4px 12px", borderRadius: 999,
//                       fontSize: "0.74rem", fontFamily: "JetBrains Mono, monospace",
//                     }}>
//                       {tag}
//                     </span>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </Reveal>
//       </div>

//       <style>{`
//         @media (max-width: 900px) {
//           #skills > div > div:last-child { grid-template-columns: 1fr !important; }
//           #skills { padding: 70px 24px !important; }
//           #skills > div { padding: 36px 24px !important; }
//         }
//       `}</style>
//     </section>
//   );
// }

