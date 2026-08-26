"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const services = [
  "Backend & API Development",
  "Full-Stack Web Development",
  "Mobile App Development",
  "Automation & API Integrations",
  "AI Integration & AI-Powered Features",
  "Data Analytics & Visualization",
];

const socials = [
  { icon: <FaXTwitter size={16} />, href: "https://twitter.com", label: "X (Twitter)" },
  { icon: <FaLinkedin size={16} />, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: <FaGithub size={16} />, href: "https://github.com", label: "GitHub" },
  { icon: <FaEnvelope size={15} />, href: "mailto:your@email.com", label: "Email" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    // TODO: wire up to Formspree or EmailJS
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: 8, padding: "12px 16px",
    color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem", outline: "none", width: "100%",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ padding: "0 60px 100px", maxWidth: 1200, margin: "0 auto" }}>
      <Reveal>
        <div style={{ background: "var(--bg2)", borderRadius: 24, padding: "70px 60px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
              // let&apos;s build together
            </p>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Let&apos;s Work Together
            </h2>
          </div>

          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 60, marginTop: 50,
          }}>
            {/* Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <p style={{ color: "var(--muted-foreground)", fontSize: "0.87rem", marginBottom: 4 }}>Send me a message</p>
              {[
                { label: "Name", key: "name", type: "text", placeholder: "Your name" },
                { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
              ].map((f) => (
                <div key={f.key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ fontSize: "0.78rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key as keyof typeof form]}
                    placeholder={f.placeholder}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--primary-border)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                  />
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: "0.78rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>Message</label>
                <textarea
                  value={form.message}
                  placeholder="Tell me about your project..."
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary-border)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
              </div>
              <button
                onClick={handleSubmit}
                style={{
                  background: sent ? "#22c55e" : "var(--primary)",
                  color: "#fff", border: "none",
                  padding: "13px 30px", borderRadius: 8,
                  fontWeight: 600, fontSize: "0.92rem", width: "100%",
                  boxShadow: "0 0 24px rgba(127,0,255,0.3)",
                  transition: "background 0.25s, transform 0.15s",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) => {
                  if (!sent) {
                    e.currentTarget.style.background = "var(--accent-foreground)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!sent) {
                    e.currentTarget.style.background = "var(--primary)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }
                }}
              >
                {sent ? "Message Sent! ✓" : "Send Message"}
              </button>
            </div>

            {/* Info */}
            <div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: 14 }}>
                Always open to new opportunities
              </h3>
              {/* <p style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                Whether you have a specific project in mind or just want to explore possibilities, I&apos;d love to connect. I&apos;m especially interested in backend contracts, full-stack builds, and African tech ventures.
              </p> */}
              <p style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                Whether you need a backend system, full-stack application, automated
                workflow, AI integration, or data analysis, I&apos;m interested in
                building practical solutions that solve real problems. I&apos;m open to
                freelance projects, collaborations, and opportunities to build useful
                technology.
              </p>
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                {services.map((s) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted-foreground)", fontSize: "0.88rem" }}>
                    <span style={{ color: "var(--accent-foreground)", fontSize: "0.7rem" }}>▸</span>
                    {s}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 28 }}>
                <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace", marginBottom: 10 }}>
                  // my socials
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      style={{
                        width: 38, height: 38, background: "var(--bg3)",
                        border: "1px solid var(--border)", borderRadius: 10,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--muted-foreground)", textDecoration: "none", fontSize: "0.85rem",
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
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <style>{`
        @media (max-width: 900px) {
          #contact { padding: 0 24px 60px !important; }
          #contact > div > div > div:last-child { grid-template-columns: 1fr !important; }
          #contact > div > div { padding: 40px 24px !important; }
        }
      `}</style>
    </section>
  );
}


// "use client";
// import { useState } from "react";
// import Reveal from "./Reveal";

// const services = [
//   "Backend & API Development",
//   "Full-Stack Web Development",
//   "Mobile App Development",
//   "Automation & API Integrations",
//   "AI Integration & AI-Powered Features",
//   "Data Analytics & Visualization",
// ];

// const socials = [
//   { label: "𝕏", href: "https://twitter.com" },
//   { label: "in", href: "https://linkedin.com" },
//   { label: "GH", href: "https://github.com" },
//   { label: "✉", href: "mailto:your@email.com" },
// ];

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [sent, setSent] = useState(false);

//   const handleSubmit = (e: React.MouseEvent) => {
//     e.preventDefault();
//     // TODO: wire up to Formspree or EmailJS
//     setSent(true);
//     setTimeout(() => setSent(false), 3000);
//     setForm({ name: "", email: "", message: "" });
//   };

//   const inputStyle: React.CSSProperties = {
//     background: "var(--bg3)", border: "1px solid var(--border)",
//     borderRadius: 8, padding: "12px 16px",
//     color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
//     fontSize: "0.9rem", outline: "none", width: "100%",
//     transition: "border-color 0.2s",
//   };

//   return (
//     <section id="contact" style={{ padding: "0 60px 100px", maxWidth: 1200, margin: "0 auto" }}>
//       <Reveal>
//         <div style={{ background: "var(--bg2)", borderRadius: 24, padding: "70px 60px" }}>
//           <div style={{ textAlign: "center" }}>
//             <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "var(--accent-foreground)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
//               // let&apos;s build together
//             </p>
//             <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
//               Let&apos;s Work Together
//             </h2>
//           </div>

//           <div style={{
//             display: "grid", gridTemplateColumns: "1fr 1fr",
//             gap: 60, marginTop: 50,
//           }}>
//             {/* Form */}
//             <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//               <p style={{ color: "var(--muted-foreground)", fontSize: "0.87rem", marginBottom: 4 }}>Send me a message</p>
//               {[
//                 { label: "Name", key: "name", type: "text", placeholder: "Your name" },
//                 { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
//               ].map((f) => (
//                 <div key={f.key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
//                   <label style={{ fontSize: "0.78rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>{f.label}</label>
//                   <input
//                     type={f.type}
//                     value={form[f.key as keyof typeof form]}
//                     placeholder={f.placeholder}
//                     onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
//                     style={inputStyle}
//                     onFocus={(e) => (e.target.style.borderColor = "var(--primary-border)")}
//                     onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
//                   />
//                 </div>
//               ))}
//               <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
//                 <label style={{ fontSize: "0.78rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace" }}>Message</label>
//                 <textarea
//                   value={form.message}
//                   placeholder="Tell me about your project..."
//                   onChange={(e) => setForm({ ...form, message: e.target.value })}
//                   style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
//                   onFocus={(e) => (e.target.style.borderColor = "var(--primary-border)")}
//                   onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
//                 />
//               </div>
//               <button
//                 onClick={handleSubmit}
//                 style={{
//                   background: sent ? "#22c55e" : "var(--primary)",
//                   color: "#fff", border: "none",
//                   padding: "13px 30px", borderRadius: 8,
//                   fontWeight: 600, fontSize: "0.92rem", width: "100%",
//                   boxShadow: "0 0 24px rgba(127,0,255,0.3)",
//                   transition: "background 0.25s, transform 0.15s",
//                   fontFamily: "'DM Sans', sans-serif",
//                 }}
//                 onMouseEnter={(e) => {
//                   if (!sent) {
//                     e.currentTarget.style.background = "var(--accent-foreground)";
//                     e.currentTarget.style.transform = "translateY(-2px)";
//                   }
//                 }}
//                 onMouseLeave={(e) => {
//                   if (!sent) {
//                     e.currentTarget.style.background = "var(--primary)";
//                     e.currentTarget.style.transform = "translateY(0)";
//                   }
//                 }}
//               >
//                 {sent ? "Message Sent! ✓" : "Send Message"}
//               </button>
//             </div>

//             {/* Info */}
//             <div>
//               <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: 14 }}>
//                 Always open to new opportunities
//               </h3>
//               {/* <p style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.9rem" }}>
//                 Whether you have a specific project in mind or just want to explore possibilities, I&apos;d love to connect. I&apos;m especially interested in backend contracts, full-stack builds, and African tech ventures.
//               </p> */}
//               <p style={{ color: "var(--muted-foreground)", lineHeight: 1.8, fontSize: "0.9rem" }}>
//                 Whether you need a backend system, full-stack application, automated
//                 workflow, AI integration, or data analysis, I&apos;m interested in
//                 building practical solutions that solve real problems. I&apos;m open to
//                 freelance projects, collaborations, and opportunities to build useful
//                 technology.
//               </p>
//               <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
//                 {services.map((s) => (
//                   <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted-foreground)", fontSize: "0.88rem" }}>
//                     <span style={{ color: "var(--accent-foreground)", fontSize: "0.7rem" }}>▸</span>
//                     {s}
//                   </div>
//                 ))}
//               </div>
//               <div style={{ marginTop: 28 }}>
//                 <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", fontFamily: "JetBrains Mono, monospace", marginBottom: 10 }}>
//                   // my socials
//                 </p>
//                 <div style={{ display: "flex", gap: 10 }}>
//                   {socials.map((s) => (
//                     <a
//                       key={s.label}
//                       href={s.href}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       style={{
//                         width: 38, height: 38, background: "var(--bg3)",
//                         border: "1px solid var(--border)", borderRadius: 10,
//                         display: "flex", alignItems: "center", justifyContent: "center",
//                         color: "var(--muted-foreground)", textDecoration: "none", fontSize: "0.85rem",
//                         transition: "border-color 0.2s, color 0.2s",
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.borderColor = "var(--primary-border)";
//                         e.currentTarget.style.color = "var(--accent-foreground)";
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.borderColor = "var(--border)";
//                         e.currentTarget.style.color = "var(--muted-foreground)";
//                       }}
//                     >
//                       {s.label}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </Reveal>

//       <style>{`
//         @media (max-width: 900px) {
//           #contact { padding: 0 24px 60px !important; }
//           #contact > div > div > div:last-child { grid-template-columns: 1fr !important; }
//           #contact > div > div { padding: 40px 24px !important; }
//         }
//       `}</style>
//     </section>
//   );
// }


