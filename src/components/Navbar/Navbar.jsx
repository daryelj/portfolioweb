import React from "react";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        padding: "16px 20px",
        backgroundColor: "#f8f9fa",
        borderBottom: "1px solid #dee2e6",
        fontSize: "14px",
        zIndex: 100,
      }}
    >
      <a href="#hero" style={{ fontWeight: "500" }}>
        Home
      </a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
