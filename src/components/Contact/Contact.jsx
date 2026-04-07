import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "60px 20px",
        backgroundColor: "#f1f3f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "24px" }}>Get In Touch</h2>
      <div
        style={{
          display: "flex",
          gap: "24px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <a
          href="mailto:you@example.com"
          style={{
            fontSize: "1.1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          Email
        </a>
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: "1.1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: "1.1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          LinkedIn
        </a>
        <a
          href="/path/to/resume.pdf"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: "1.1rem",
            color: "#007bff",
            textDecoration: "none",
          }}
        >
          Resume
        </a>
      </div>
    </section>
  );
}
