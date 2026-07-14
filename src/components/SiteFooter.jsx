import { useState } from "react";
import { Blob } from "./Decorations";
import "./SiteFooter.css";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: ["Home", "Studio", "Service", "Blog"],
  },
  {
    heading: "Terms & Policies",
    links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  },
  {
    heading: "Follow Us",
    links: ["Instagram", "LinkedIn", "Youtube", "Twitter"],
  },
];

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <footer className="site-footer" id="contact">
      <Blob className="site-footer__blob" color="#7C5CFF" />

      <div className="site-footer__arrows" aria-hidden="true">
        <svg viewBox="0 0 140 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4C10 24 10 40 20 54M20 54L12 44M20 54L28 46" stroke="#EE6A53" strokeWidth="2" strokeLinecap="round" />
          <path d="M70 4C60 24 60 40 70 54M70 54L62 44M70 54L78 46" stroke="#EE6A53" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container site-footer__newsletter">
        <h2 className="site-footer__title">
          Subscribe to
          <br />
          our newsletter
        </h2>
        <p className="site-footer__subtitle">To make your stay special and even more memorable</p>

        <form className="site-footer__form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="site-footer__input"
          />
          <button type="submit" className="site-footer__cta">
            {submitted ? "Subscribed ✓" : "Subscribe Now"}
          </button>
        </form>
      </div>

      <div className="container site-footer__bottom">
        <div className="site-footer__columns">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="site-footer__column">
              <h3>{col.heading}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer__column">
            <h3>Get in touch</h3>
            <ul>
              <li>1498 W Fluton ste, STE 2D Chicago, IL 63867.</li>
              <li>(123) 456 7890 00</li>
              <li>info@elementum.com</li>
            </ul>
          </div>
        </div>

        <hr className="site-footer__rule" />

        <p className="site-footer__copyright">©2026 Elementum. All rights reserved</p>
      </div>
    </footer>
  );
}
