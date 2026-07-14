import { useState } from "react";
import "./Navbar.css";

const LINKS = ["Home", "Studio", "Services", "Contact", "FAQs"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__logo">
          Elementum
        </a>

        <nav className={`navbar__links ${open ? "is-open" : ""}`} aria-label="Primary">
          <ul>
            {LINKS.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`navbar__toggle ${open ? "is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
