"use client";

import { useEffect, useRef, useState } from "react";
import "./Nav.css";
import Logo from "../../components/Logo/Logo";
import { ArrowIcon, StarIcon } from "../../components/ButtonIcons/ButtonIcons";

const LINKS = [
  ["#plan", "Smile plan"],
  ["#services", "Treatments"],
  ["#week", "Smile tips"],
  ["#why", "Why us"],
  ["#faq", "FAQ"],
  ["#meet", "Meet Dr. Ritu"],
];

// Matches the max-width of the menu media query in Nav.css
const MENU_QUERY = "(max-width: 960px)";

// Sticky top bar: logo, section links and the yellow "Book a visit" button.
// On tablets and phones (≤960px) the links fold into a drop-down menu behind
// the round menu button; on phones (≤560px) the bar's "Book a visit" button
// moves into that menu too.
const Nav = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // While the menu is open: Esc or a tap outside the bar closes it, and
  // widening the window past the menu breakpoint resets it.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (!navRef.current.contains(event.target)) setOpen(false);
    };
    const query = window.matchMedia(MENU_QUERY);
    const onChange = (event) => {
      if (!event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    query.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      query.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav ref={navRef} className={open ? "open" : undefined}>
      <div className="wrap">
        <Logo />
        <div className="links" id="navLinks">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
          {/* phones only: the bar has no room for the button, so it sits at the end of the menu */}
          <a className="btn mbook" href="#book" onClick={close}>
            <StarIcon />
            <span>Book a visit</span>
            <ArrowIcon />
          </a>
        </div>
        <a className="btn nbook" href="#book">
          <StarIcon />
          <span>Book a visit</span>
          <ArrowIcon />
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="navLinks"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};

export default Nav;
