"use client";
import Image from "next/image";
import Reveal from "./Reveal";
import { FaGithub } from "react-icons/fa";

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
    github: "https://github.com/adisaolawale/booking-system",
    live: "http://bookease-gray.vercel.app/",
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
    github: "https://github.com/adisaolawale/ayeo-lab-website",
    live: "https://ayeo.name.ng",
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
    github: "https://github.com/adisaolawale/social-api",
    live: "https://social-api-ereo.onrender.com/api-docs",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
      <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
        {"// what I've shipped"}
      </p>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
        My Projects
      </h2>
      <p style={{ color: "var(--muted-foreground)", marginTop: 8, fontSize: "0.95rem" }}>
        A collection of things I&apos;ve built — from scalable APIs to full-stack platforms and mobile apps.
      </p>

      <Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className="project-card"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary-border)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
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
                <span style={{
                  position: "absolute", top: 12, left: 12,
                  background: "rgba(8,8,16,0.55)", backdropFilter: "blur(6px)",
                  color: "#fff", fontFamily: "JetBrains Mono, monospace",
                  fontSize: "0.72rem", fontWeight: 600,
                  padding: "3px 9px", borderRadius: 6,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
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
                        background: isGray ? "var(--surface-muted)" : "var(--accent)",
                        border: `1px solid ${isGray ? "var(--border)" : "var(--primary-border)"}`,
                        color: isGray ? "var(--muted-foreground)" : "var(--accent-foreground)",
                        padding: "3px 10px", borderRadius: 999,
                        fontSize: "0.72rem", fontFamily: "JetBrains Mono, monospace",
                      }}>
                        {tag}
                      </span>
                    );
                  })}
                </div>
                <p style={{ color: "var(--muted-foreground)", fontSize: "0.83rem", lineHeight: 1.65, flex: 1, marginBottom: 16 }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <a
                    href={p.live}
                    style={{
                      fontSize: "0.77rem", color: "var(--accent-foreground)",
                      textDecoration: "none", fontFamily: "JetBrains Mono, monospace",
                      border: "1px solid var(--primary-border)",
                      padding: "5px 12px", borderRadius: 6,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    View Project ↗
                  </a>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      { icon: <FaGithub size={14} />, href: p.github },
                      { icon: "↗", href: p.live },
                    ].map((link, k) => (
                      <a
                        key={k}
                        href={link.href}
                        style={{
                          width: 32, height: 32,
                          background: "var(--surface-muted)",
                          border: "1px solid var(--border)",
                          borderRadius: 8, display: "flex",
                          alignItems: "center", justifyContent: "center",
                          color: "var(--muted-foreground)", textDecoration: "none",
                          fontSize: "0.8rem",
                          transition: "border-color 0.2s, color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "var(--primary-border)";
                          e.currentTarget.style.color = "var(--accent-foreground)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "var(--border)";
                          e.currentTarget.style.color = "var(--muted-foreground)";
                        }}
                      >
                        {link.icon}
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
          border: 1px solid var(--border);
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
// import Image from "next/image";
// import Reveal from "./Reveal";

// const projects = [
//   {
//     image: "/projects/bookease.png",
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
//     image: "/projects/ayeo.png",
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
//     image: "/projects/social-media-api.png",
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

// export default function Projects() {
//   return (
//     <section id="projects" style={{ padding: "100px 60px", maxWidth: 1200, margin: "0 auto" }}>
//       <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//         {"// what I've shipped"}
//       </p>
//       <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
//         My Projects
//       </h2>
//       <p style={{ color: "var(--muted-foreground)", marginTop: 8, fontSize: "0.95rem" }}>
//         A collection of things I&apos;ve built — from scalable APIs to full-stack platforms and mobile apps.
//       </p>

//       <Reveal>
//         <div className="projects-grid">
//           {projects.map((p, i) => (
//             <div
//               key={i}
//               className="project-card"
//               onMouseEnter={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--primary-border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
//               }}
//               onMouseLeave={(e) => {
//                 (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
//                 (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
//               }}
//             >
//               {/* Thumbnail */}
//               <div style={{ height: 150, position: "relative", overflow: "hidden" }}>
//                 <Image
//                   src={p.image}
//                   alt={p.name}
//                   fill
//                   sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                   style={{ objectFit: "cover" }}
//                 />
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
//                         background: isGray ? "var(--surface-muted)" : "var(--accent)",
//                         border: `1px solid ${isGray ? "var(--border)" : "var(--primary-border)"}`,
//                         color: isGray ? "var(--muted-foreground)" : "var(--accent-foreground)",
//                         padding: "3px 10px", borderRadius: 999,
//                         fontSize: "0.72rem", fontFamily: "JetBrains Mono, monospace",
//                       }}>
//                         {tag}
//                       </span>
//                     );
//                   })}
//                 </div>
//                 <p style={{ color: "var(--muted-foreground)", fontSize: "0.83rem", lineHeight: 1.65, flex: 1, marginBottom: 16 }}>
//                   {p.desc}
//                 </p>
//                 <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                   <a
//                     href={p.live}
//                     style={{
//                       fontSize: "0.77rem", color: "var(--accent-foreground)",
//                       textDecoration: "none", fontFamily: "JetBrains Mono, monospace",
//                       border: "1px solid var(--primary-border)",
//                       padding: "5px 12px", borderRadius: 6,
//                       transition: "background 0.2s",
//                     }}
//                     onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent)")}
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
//                           background: "var(--surface-muted)",
//                           border: "1px solid var(--border)",
//                           borderRadius: 8, display: "flex",
//                           alignItems: "center", justifyContent: "center",
//                           color: "var(--muted-foreground)", textDecoration: "none",
//                           fontSize: "0.8rem",
//                           transition: "border-color 0.2s, color 0.2s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.borderColor = "var(--primary-border)";
//                           e.currentTarget.style.color = "var(--accent-foreground)";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.borderColor = "var(--border)";
//                           e.currentTarget.style.color = "var(--muted-foreground)";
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
//           border: 1px solid var(--border);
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

