"use client";
export default function Footer() {
  return (
    <footer style={{
      textAlign: "center", padding: "30px",
      color: "var(--muted-foreground)", fontSize: "0.78rem",
      fontFamily: "JetBrains Mono, monospace",
      borderTop: "1px solid var(--border)",
    }}>
      designed & built by{" "}
      <span style={{ color: "var(--accent-foreground)" }}>Olawale · Adisa</span>
      {" "}· {new Date().getFullYear()} · all systems go ✦
    </footer>
  );
}



// "use client";
// export default function Footer() {
//   return (
//     <footer style={{
//       textAlign: "center", padding: "30px",
//       color: "var(--muted)", fontSize: "0.78rem",
//       fontFamily: "JetBrains Mono, monospace",
//       borderTop: "1px solid var(--card-border)",
//     }}>
//       designed & built by{" "}
//       <span style={{ color: "var(--purple-light)" }}>Olawale · Adisa</span>
//       {" "}· {new Date().getFullYear()} · all systems go ✦
//     </footer>
//   );
// }
