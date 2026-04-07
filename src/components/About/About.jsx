import React from "react";

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "60px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "24px" }}>About Me</h2>
      <div style={{ maxWidth: "700px", lineHeight: "1.6" }}>
        <p style={{ marginBottom: "16px" }}>
          Full‑stack‑oriented developer with a strong focus on middle‑tier and
          database systems, complemented by modern development tools such as
          JavaScript and React front‑end experience.
        </p>
        <p style={{ marginBottom: "16px" }}>
          I practice systematic testing of APIs and backend logic, including
          writing and executing tests to validate data flow, business rules, and
          compliance with vulnerability and security standards.
        </p>
        <p style={{ marginBottom: "16px" }}>
          Based in Elizabethtown, KY, I enjoy building robust backend logic and
          data‑layer components, while still being comfortable enough with the
          frontend to ship cohesive, working applications from end to end.
        </p>
        <p style={{ marginBottom: "16px" }}>
          When I’m not coding, I like tinkering with Linux systems, working on
          vehicles, and playing MMOs like Elder Scrolls Online, which keeps me
          grounded in both problem‑solving and user‑driven experiences.
        </p>
      </div>
    </section>
  );
}
