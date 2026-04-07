// src/components/Hero/Hero.jsx

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        padding: "120px 20px 80px",
        textAlign: "center",
        backgroundColor: "#f1f3f5",
      }}
    >
      <h1 style={{ fontSize: "3rem", margin: "0 0 16px" }}>
        Daryel L. Johnson
      </h1>
      <p style={{ fontSize: "1.2rem", margin: "0 0 32px" }}>
        Software Developer • Elizabethtown, KY
      </p>
      <p style={{ fontSize: "1.1rem", margin: "0 0 32px", color: "#495057" }}>
        Full‑stack‑oriented developer with a strong focus on middle‑tier and
        database systems, complemented by modern JavaScript and React front‑end
        experience.
      </p>
      <a
        href="#projects"
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "4px",
          textDecoration: "none",
        }}
      >
        View Projects
      </a>
    </section>
  );
}
