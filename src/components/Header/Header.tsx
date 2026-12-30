import { useEffect, useState } from "react";
import { Container } from "./styles";
import Resume from "../../assets/AvishkaGamageResume.pdf";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#Work", label: "Experience" },
  { href: "#Education", label: "Education" },
  { href: "#project", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isActive, setActive] = useState(false);
  const [isLight, setLight] = useState(() => localStorage.getItem("theme") === "light");

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  }, [isLight]);

  return (
    <Container className="header-fixed">
      <a href="#home" className="logo">
        {"<Avishka Chanaka/>"}
      </a>
      <input
        onChange={() => setLight(!isLight)}
        checked={isLight}
        type="checkbox"
        id="switch"
        name="mode"
      />
      <label htmlFor="switch">Light mode</label>
      <nav id="main-nav" className={isActive ? "active" : ""}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setActive(false)}>
            {label}
          </a>
        ))}
        <a href={Resume} download="Avishka_Gamage_CV.pdf" className="button">
          Resume
        </a>
      </nav>
      <button
        type="button"
        aria-expanded={isActive}
        aria-controls="main-nav"
        aria-label={isActive ? "Close menu" : "Open menu"}
        className="menu-button"
        onClick={() => setActive(!isActive)}
      >
        <span className={isActive ? "menu active" : "menu"}></span>
      </button>
    </Container>
  );
}
