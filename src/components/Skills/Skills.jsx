import React from "react";

const technologyTags = [
  "JavaScript",
  "React",
  "Next.js",
  "HTML & CSS",
  "Linux",
  "Bash",
  "Git",
  "Docker",
  // add more as you like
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
      <h2 style={{ fontSize: "2rem", marginBottom: "24px" }}>Skills</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {technologyTags.map((tag) => (
          <div
            key={tag}
            style={{
              padding: "8px 16px",
              border: "1px solid #ced4da",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </section>
  );
}
