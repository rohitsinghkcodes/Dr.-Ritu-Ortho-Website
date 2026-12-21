import "./Footer.css";
import Logo from "../../components/Logo/Logo";

// Footer (#family): the cartoon family standing on the pink hill; a row with
// the logo and the LinkedIn / Instagram icons; then a thin separator line and
// the right-aligned copyright row at the very bottom. The base .soc icon
// styles are in BookVisit.css (Footer.css makes them smaller and outlined).
// The floating game button (BracesGame) hides while this footer is on screen,
// so it never covers the icons or the copyright.
const Footer = () => {
  return (
    <footer id="family">
      <svg className="fw" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V78C180 70 300 12 600 10S1020 70 1200 78V90Z" fill="#d73973" />
        <g fill="#ffd43b">
          <circle cx="150" cy="72" r="5" />
          <circle cx="1050" cy="72" r="5" />
          <circle cx="330" cy="40" r="4" />
          <circle cx="870" cy="40" r="4" />
        </g>
      </svg>
      <img
        className="crowd"
        src="/img/family-cut.webp"
        width="1100"
        height="477"
        loading="lazy"
        alt="Dr. Ritu surrounded by a big cartoon family, from grandparents to kids in braces"
      />
      {/* logo | social icons */}
      <div className="wrap ftop">
        <Logo />
        <div className="soc">
          <a href="https://www.linkedin.com/in/dr-ritu-kumari-313530281/" aria-label="Dr. Ritu on LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"
              />
            </svg>
          </a>
          <a href="https://www.instagram.com/thee_ortho_tales/" aria-label="Dr. Ritu on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      {/* separator line, then the copyright row flush with the bottom of the page */}
      <div className="wrap">
        <p className="fbar">
          <span>© 2026 Dr. Ritu Kumari.</span> <span>All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
