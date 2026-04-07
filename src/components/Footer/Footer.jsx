import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "24px 20px",
        backgroundColor: "#343a40",
        color: "white",
        textAlign: "center",
        fontSize: "14px",
      }}
    >
      © {new Date().getFullYear()} Daryel J. [Your Last Name] • Built with React
    </footer>
  );
}
