import React from "react";

// Fake project data – replace with your own after
const projects = [
  {
    id: 1,
    name: "Task Manager App",
    description:
      "A React task manager with category filtering, search, and inline editing.",
    link: "https://github.com/daryelj/task_manager",
  },
  {
    id: 2,
    name: "Portfolio Website",
    description:
      "Single‑page portfolio built with React showcasing projects and skills.",
    link: "https://github.com/yourusername/portfolio",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "60px 20px 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "32px" }}>Projects</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "32px",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        {projects.map((proj) => (
          <article
            key={proj.id}
            style={{
              border: "1px solid #dee2e6",
              borderRadius: "8px",
              padding: "20px",
              backgroundColor: "white",
            }}
          >
            <h3 style={{ margin: "0 0 8px", fontSize: "1.4rem" }}>
              {proj.name}
            </h3>
            <p style={{ marginBottom: "16px" }}>{proj.description}</p>
            <a
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              style={{
                color: "#007bff",
                textDecoration: "underline",
              }}
            >
              View on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
