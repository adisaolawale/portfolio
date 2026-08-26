"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`;
        ringRef.current.style.top = `${ring.current.y}px`;
      }
      requestAnimationFrame(animate);
    };

    const onEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = "translate(-50%,-50%) scale(1.6)";
        ringRef.current.style.opacity = "0.35";
      }
    };
    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = "translate(-50%,-50%) scale(1)";
        ringRef.current.style.opacity = "0.6";
      }
    };

    const interactives = document.querySelectorAll("a, button, input, textarea");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    window.addEventListener("mousemove", onMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          width: 10, height: 10,
          background: "var(--primary)",
          borderRadius: "50%",
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%,-50%)",
          transition: "background 0.2s",
        }}
      />
      <div
        ref={ringRef}
        style={{
          width: 36, height: 36,
          border: "1.5px solid var(--secondary)",
          borderRadius: "50%",
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate(-50%,-50%)",
          opacity: 0.6,
          transition: "transform 0.18s ease, opacity 0.18s ease",
        }}
      />
    </>
  );
}


// "use client";
// import { useEffect, useRef } from "react";

// export default function Cursor() {
//   const cursorRef = useRef<HTMLDivElement>(null);
//   const ringRef = useRef<HTMLDivElement>(null);
//   const mouse = useRef({ x: 0, y: 0 });
//   const ring = useRef({ x: 0, y: 0 });

//   useEffect(() => {
//     const onMove = (e: MouseEvent) => {
//       mouse.current = { x: e.clientX, y: e.clientY };
//       if (cursorRef.current) {
//         cursorRef.current.style.left = `${e.clientX}px`;
//         cursorRef.current.style.top = `${e.clientY}px`;
//       }
//     };

//     const animate = () => {
//       ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
//       ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
//       if (ringRef.current) {
//         ringRef.current.style.left = `${ring.current.x}px`;
//         ringRef.current.style.top = `${ring.current.y}px`;
//       }
//       requestAnimationFrame(animate);
//     };

//     const onEnter = () => {
//       if (ringRef.current) {
//         ringRef.current.style.transform = "translate(-50%,-50%) scale(1.6)";
//         ringRef.current.style.opacity = "0.35";
//       }
//     };
//     const onLeave = () => {
//       if (ringRef.current) {
//         ringRef.current.style.transform = "translate(-50%,-50%) scale(1)";
//         ringRef.current.style.opacity = "0.6";
//       }
//     };

//     const interactives = document.querySelectorAll("a, button, input, textarea");
//     interactives.forEach((el) => {
//       el.addEventListener("mouseenter", onEnter);
//       el.addEventListener("mouseleave", onLeave);
//     });

//     window.addEventListener("mousemove", onMove);
//     animate();

//     return () => {
//       window.removeEventListener("mousemove", onMove);
//       interactives.forEach((el) => {
//         el.removeEventListener("mouseenter", onEnter);
//         el.removeEventListener("mouseleave", onLeave);
//       });
//     };
//   }, []);

//   return (
//     <>
//       <div
//         ref={cursorRef}
//         style={{
//           width: 10, height: 10,
//           background: "var(--purple)",
//           borderRadius: "50%",
//           position: "fixed",
//           pointerEvents: "none",
//           zIndex: 9999,
//           transform: "translate(-50%,-50%)",
//           transition: "background 0.2s",
//         }}
//       />
//       <div
//         ref={ringRef}
//         style={{
//           width: 36, height: 36,
//           border: "1.5px solid var(--purple-light)",
//           borderRadius: "50%",
//           position: "fixed",
//           pointerEvents: "none",
//           zIndex: 9998,
//           transform: "translate(-50%,-50%)",
//           opacity: 0.6,
//           transition: "transform 0.18s ease, opacity 0.18s ease",
//         }}
//       />
//     </>
//   );
// }
