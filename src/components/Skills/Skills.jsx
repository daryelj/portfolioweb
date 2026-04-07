// src/components/Skills/Skills.jsx

const strongSkills = [
  "JavaScript",
  "Next.js",
  "Node.js",
  "Express",
  "REST APIs",
  "Java",
  "SQL",
  "Oracle",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Linux",
  "Bash",
  "Git",
  "APIs",
];

const otherSkills = [
  "HTML & CSS",
  "React",
  "Next.js (front-end side / pages)",
  "JSON",
  "Deployment",
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "60px 20px",
        backgroundColor: "#f8f9fa",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "16px" }}>Skills</h2>
      <p
        style={{
          fontSize: "1.1rem",
          marginBottom: "24px",
          maxWidth: "700px",
          margin: "0 auto 24px",
          color: "#495057",
        }}
      >
        Middle‑tier and database‑focused developer with strong comfort in modern
        JavaScript and Linux environments.
      </p>

      <h3
        style={{
          fontSize: "1.3rem",
          marginBottom: "12px",
          color: "#333",
        }}
      >
        Middle‑Tier & Databases
      </h3>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          maxWidth: "700px",
          margin: "0 auto 16px",
        }}
      >
        {strongSkills.map((tag) => (
          <div
            key={tag}
            style={{
              padding: "6px 12px",
              border: "1px solid #add8e6",
              borderRadius: "16px",
              fontSize: "14px",
              backgroundColor: "#edf2f7",
              color: "#2c5282",
            }}
          >
            {tag}
          </div>
        ))}
      </div>

      <h3
        style={{
          fontSize: "1.3rem",
          marginBottom: "12px",
          color: "#333",
        }}
      >
        Front‑End / Tools
      </h3>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        {otherSkills.map((tag) => (
          <div
            key={tag}
            style={{
              padding: "6px 12px",
              border: "1px solid #cbd5e0",
              borderRadius: "16px",
              fontSize: "14px",
              backgroundColor: "#f7fafc",
              color: "#4a5568",
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </section>
  );
}
