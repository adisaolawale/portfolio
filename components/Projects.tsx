"use client";
import Image from "next/image";
import Reveal from "./Reveal";

const projects = [
  {
    image: "/projects/bookease.png",
    name: "BookEase",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Node.js",
      "REST API",
      "Authentication",
    ],
    gray: [2],
    desc: "Full-stack booking platform built to manage services, customers, bookings, availability, and business operations through a modern web application.",
    github: "#",
    live: "#",
  },

  {
    image: "/projects/ayeo.png",
    name: "Ayeo",
    tags: [
      "Next.js",
      "React Native",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "AI",
      "REST API",
      "Real-time",
    ],
    gray: [2],
    desc: "A social workspace platform for university students combining communities, messaging, productivity tools, AI assistance, marketplaces, and collaborative hubs.",
    github: "#",
    live: "#",
  },

  {
    image: "/projects/social-media-api.png",
    name: "Social Media REST API",
    tags: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "JWT",
      "BullMQ",
      "REST API",
      "Swagger",
      "Docker",
    ],
    gray: [2],
    desc: "Production-focused social media backend with authentication, posts, comments, feeds, messaging, notifications, uploads, caching, background jobs, and API documentation.",
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--purple-light)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
        {"// what I've shipped"}
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
        My Projects
      </h2>
      <p style={{ color: "var(--muted)", marginTop: 8, fontSize: "0.95rem" }}>
        A collection of things I&apos;ve built — from scalable APIs to full-stack platforms and mobile apps.
      </p>

      <Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--purple-border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--card-border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              {/* Thumbnail */}
              <div style={{ height: 150, position: "relative", overflow: "hidden" }}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(135deg, rgba(127,0,255,0.18), transparent)",
                }} />
              </div>

              {/* Body */}
              <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: 10 }}>
                  {p.name}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                  {p.tags.map((tag, j) => {
                    const isGray = p.gray?.includes(j);
                    return (
                      <span key={j} style={{
                        background: isGray ? "var(--surface-muted)" : "rgba(127,0,255,0.1)",
                        border: `1px solid ${isGray ? "var(--card-border)" : "var(--purple-border)"}`,
                        color: isGray ? "var(--muted)" : "var(--purple-light)",
                        padding: "3px 10px", borderRadius: 999,
                        fontSize: "0.72rem", fontFamily: "JetBrains Mono, monospace",
                      }}>
                        {tag}
                      </span>
                    );
                  })}
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.83rem", lineHeight: 1.65, flex: 1, marginBottom: 16 }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <a
                    href={p.live}
                    style={{
                      fontSize: "0.77rem", color: "var(--purple-light)",
                      textDecoration: "none", fontFamily: "JetBrains Mono, monospace",
                      border: "1px solid var(--purple-border)",
                      padding: "5px 12px", borderRadius: 6,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--purple-dim)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    View Details
                  </a>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      { label: "GH", href: p.github },
                      { label: "↗", href: p.live },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        style={{
                          width: 32, height: 32,
                          background: "var(--surface-muted)",
                          border: "1px solid var(--card-border)",
                          borderRadius: 8, display: "flex",
                          alignItems: "center", justifyContent: "center",
                          color: "var(--muted)", textDecoration: "none",
                          fontSize: "0.8rem",
                          transition: "border-color 0.2s, color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "var(--purple-border)";
                          e.currentTarget.style.color = "var(--purple-light)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "var(--card-border)";
                          e.currentTarget.style.color = "var(--muted)";
                        }}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 40px;
          align-items: stretch;
        }
        .project-card {
          background: var(--card);
          border: 1px solid var(--card-border);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color 0.2s, transform 0.25s, box-shadow 0.25s;
        }
        .project-card:hover {
          box-shadow: 0 8px 32px rgba(127,0,255,0.12);
        }

        /* 2 columns on medium screens */
        @media (max-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* 1 column on mobile */
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; }
          #projects { padding: 70px 24px !important; }
        }
      `}</style>
    </section>
  );
}




// "use client";
// import Reveal from "./Reveal";


// const projects = [
//   {
//     emoji: "📚",
//     bg: "linear-gradient(135deg, #1a0033, #0d001a)",
//     name: "BookEase",
//     tags: [
//       "Next.js",
//       "TypeScript",
//       "Prisma",
//       "PostgreSQL",
//       "Node.js",
//       "REST API",
//       "Authentication",
//     ],
//     gray: [2],
//     desc: "Full-stack booking platform built to manage services, customers, bookings, availability, and business operations through a modern web application.",
//     github: "#",
//     live: "#",
//   },

//   {
//     emoji: "⚡",
//     bg: "linear-gradient(135deg, #1a0033, #0d001a)",
//     name: "Ayeo",
//     tags: [
//       "Next.js",
//       "React Native",
//       "TypeScript",
//       "Python",
//       "FastAPI",
//       "PostgreSQL",
//       "Redis",
//       "AI",
//       "REST API",
//       "Real-time",
//     ],
//     gray: [2],
//     desc: "A social workspace platform for university students combining communities, messaging, productivity tools, AI assistance, marketplaces, and collaborative hubs.",
//     github: "#",
//     live: "#",
//   },

//   {
//     emoji: "🔐",
//     bg: "linear-gradient(135deg, #001a2e, #000d1a)",
//     name: "Social Media REST API",
//     tags: [
//       "Node.js",
//       "Express.js",
//       "TypeScript",
//       "PostgreSQL",
//       "Redis",
//       "JWT",
//       "BullMQ",
//       "REST API",
//       "Swagger",
//       "Docker",
//     ],
//     gray: [2],
//     desc: "Production-focused social media backend with authentication, posts, comments, feeds, messaging, notifications, uploads, caching, background jobs, and API documentation.",
//     github: "#",
//     live: "#",
//   },
// ];



// // const projects = [
// //   {
// //     emoji: "⚡",
// //     bg: "linear-gradient(135deg, #1a0033, #0d001a)",
// //     name: "Ayeo",
// //     tags: ["TypeScript", "PostgreSQL", "React Native"],
// //     gray: [2],
// //     desc: "Social workspace platform for Nigerian university students. Features hubs, groups, Focus Mode, AI tools, marketplace, and real-time messaging.",
// //     github: "#",
// //     live: "#",
// //   },
// //   {
// //     emoji: "🔐",
// //     bg: "linear-gradient(135deg, #001a2e, #000d1a)",
// //     name: "Social Media REST API",
// //     tags: ["Node.js", "PostgreSQL", "Redis"],
// //     gray: [2],
// //     desc: "Production-grade monolith covering auth, posts, comments, feeds, messaging, notifications, and uploads with BullMQ and Swagger docs.",
// //     github: "#",
// //     live: "#",
// //   },
// //   {
// //     emoji: "🏗️",
// //     bg: "linear-gradient(135deg, #1a1200, #0d0800)",
// //     name: "Prisma Portfolio API",
// //     tags: ["Prisma", "Express", "Swagger"],
// //     gray: [2],
// //     desc: "Freelance-ready backend boilerplate with Prisma ORM, JWT auth, role-based access, Redis caching, BullMQ, and full API documentation.",
// //     github: "#",
// //     live: "#",
// //   },
// //   {
// //     emoji: "📱",
// //     bg: "linear-gradient(135deg, #001a10, #000d08)",
// //     name: "Ayeo Mobile UI",
// //     tags: ["React Native", "RN Paper", "Design System"],
// //     gray: [2],
// //     desc: "Full mobile design system with color tokens, typography, frosted glass nav, and component library. Light & dark mode.",
// //     github: "#",
// //     live: "#",
// //   },
// //   {
// //     emoji: "🎵",
// //     bg: "linear-gradient(135deg, #1a000d, #0d0007)",
// //     name: "Adisa · Artist Site",
// //     tags: ["Next.js", "Framer Motion"],
// //     gray: [0, 1],
// //     desc: "Personal artist website for Adisa — music, visuals, Yoruba cultural storytelling. Coming soon.",
// //     github: "#",
// //     live: "#",
// //   },
// //   {
// //     emoji: "📡",
// //     bg: "linear-gradient(135deg, #001233, #000a1a)",
// //     name: "Real-time Chat System",
// //     tags: ["Socket.io", "Redis", "Node.js"],
// //     gray: [2],
// //     desc: "Scalable WebSocket messaging with read receipts, typing indicators, online presence, and Redis pub/sub for horizontal scaling.",
// //     github: "#",
// //     live: "#",
// //   },
// // ];

// export default function Projects() {
//   return (
//     <section id="projects" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
//       <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--purple-light)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//         {"// what I've shipped"}
//       </p>
//       <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
//         My Projects
//       </h2>
//       <p style={{ color: "var(--muted)", marginTop: 8, fontSize: "0.95rem" }}>
//         A collection of things I&apos;ve built — from scalable APIs to full-stack platforms and mobile apps.
//       </p>

//       <Reveal>
//         <div className="projects-grid">
//           {projects.map((p, i) => (
//             <div
//               key={i}
//               className="project-card"
//               onMouseEnter={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--purple-border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
//               }}
//               onMouseLeave={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--card-border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
//               }}
//             >
//               {/* Thumbnail */}
//               <div style={{
//                 height: 150, background: p.bg,
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 fontSize: "2.8rem", position: "relative",
//               }}>
//                 {p.emoji}
//                 <div style={{
//                   position: "absolute", inset: 0,
//                   background: "linear-gradient(135deg, rgba(127,0,255,0.18), transparent)",
//                 }} />
//               </div>

//               {/* Body */}
//               <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
//                 <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: 10 }}>
//                   {p.name}
//                 </p>
//                 <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
//                   {p.tags.map((tag, j) => {
//                     const isGray = p.gray?.includes(j);
//                     return (
//                       <span key={j} style={{
//                         background: isGray ? "rgba(255,255,255,0.04)" : "rgba(127,0,255,0.1)",
//                         border: `1px solid ${isGray ? "var(--card-border)" : "var(--purple-border)"}`,
//                         color: isGray ? "var(--muted)" : "var(--purple-light)",
//                         padding: "3px 10px", borderRadius: 999,
//                         fontSize: "0.72rem", fontFamily: "JetBrains Mono, monospace",
//                       }}>
//                         {tag}
//                       </span>
//                     );
//                   })}
//                 </div>
//                 <p style={{ color: "var(--muted)", fontSize: "0.83rem", lineHeight: 1.65, flex: 1, marginBottom: 16 }}>
//                   {p.desc}
//                 </p>
//                 <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                   <a
//                     href={p.live}
//                     style={{
//                       fontSize: "0.77rem", color: "var(--purple-light)",
//                       textDecoration: "none", fontFamily: "JetBrains Mono, monospace",
//                       border: "1px solid var(--purple-border)",
//                       padding: "5px 12px", borderRadius: 6,
//                       transition: "background 0.2s",
//                     }}
//                     onMouseEnter={(e) => (e.currentTarget.style.background = "var(--purple-dim)")}
//                     onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
//                   >
//                     View Details
//                   </a>
//                   <div style={{ display: "flex", gap: 8 }}>
//                     {[
//                       { label: "GH", href: p.github },
//                       { label: "↗", href: p.live },
//                     ].map((link) => (
//                       <a
//                         key={link.label}
//                         href={link.href}
//                         style={{
//                           width: 32, height: 32,
//                           background: "rgba(255,255,255,0.04)",
//                           border: "1px solid var(--card-border)",
//                           borderRadius: 8, display: "flex",
//                           alignItems: "center", justifyContent: "center",
//                           color: "var(--muted)", textDecoration: "none",
//                           fontSize: "0.8rem",
//                           transition: "border-color 0.2s, color 0.2s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.borderColor = "var(--purple-border)";
//                           e.currentTarget.style.color = "var(--purple-light)";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.borderColor = "var(--card-border)";
//                           e.currentTarget.style.color = "var(--muted)";
//                         }}
//                       >
//                         {link.label}
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Reveal>

//       <style>{`
//         .projects-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 24px;
//           margin-top: 40px;
//           align-items: stretch;
//         }
//         .project-card {
//           background: var(--card);
//           border: 1px solid var(--card-border);
//           border-radius: 16px;
//           overflow: hidden;
//           display: flex;
//           flex-direction: column;
//           transition: border-color 0.2s, transform 0.25s, box-shadow 0.25s;
//         }
//         .project-card:hover {
//           box-shadow: 0 8px 32px rgba(127,0,255,0.12);
//         }

//         /* 2 columns on medium screens */
//         @media (max-width: 1024px) {
//           .projects-grid { grid-template-columns: repeat(2, 1fr); }
//         }

//         /* 1 column on mobile */
//         @media (max-width: 640px) {
//           .projects-grid { grid-template-columns: 1fr; }
//           #projects { padding: 70px 24px !important; }
//         }
//       `}</style>
//     </section>
//   );
// }