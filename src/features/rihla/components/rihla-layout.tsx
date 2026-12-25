"use client";

import { useState } from "react";

import { Link } from "@/src/i18n/navigation";

export function RihlaHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>
            <i className="location-mark" aria-hidden="true" />
            Hurghada, Red Sea, Egypt
          </span>
          <Link href="/faq">Need help planning your ride?</Link>
        </div>
      </div>
      <header>
        <nav className="wrap nav" aria-label="Main navigation">
          <Link className="logo" href="/" aria-label="Rihla Horse Riding home">
            <span className="logo-mark" aria-hidden="true">
              R
            </span>
            <span className="brand">
              rihla.<small>Horse riding Hurghada</small>
            </span>
          </Link>

          <div
            id="navlinks"
            className={`navlinks ${isMenuOpen ? "open" : ""}`}
          >
            <Link href="/" className="active" onClick={closeMenu}>
              Home
            </Link>
            <Link href="/trips" onClick={closeMenu}>
              Our Rides
            </Link>
            <Link href="/trips" onClick={closeMenu}>
              Featured Trips
            </Link>
            <Link href="/about" onClick={closeMenu}>
              About Us
            </Link>
            <Link href="/gallery" onClick={closeMenu}>
              Gallery
            </Link>
            <Link href="/#reviews" onClick={closeMenu}>
              Reviews
            </Link>
            <Link href="/faq" onClick={closeMenu}>
              FAQs
            </Link>
          </div>

          <button
            type="button"
            id="menuButton"
            className="menu-button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Toggle menu"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? "×" : "☰"}
          </button>

          <Link className="button book-now" href="/trips">
            Book your ride
          </Link>
        </nav>
      </header>
    </>
  );
}

export function RihlaFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-content">
          <div className="footer-brand">
            <Link className="logo" href="/" aria-label="Rihla Horse Riding home">
              <span className="logo-mark" aria-hidden="true">
                R
              </span>
              <span className="brand">
                rihla.<small>Horse riding Hurghada</small>
              </span>
            </Link>
            <p>
              Your gateway to horseback adventures between Hurghada&apos;s Red
              Sea and the Egyptian desert.
            </p>
          </div>

          <div>
            <h4>Quick links</h4>
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/trips">Featured trips</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/faq">FAQs</Link>
          </div>

          <div>
            <h4>Our experiences</h4>
            <Link href="/trips">All rides</Link>
            <Link href="/experiences">Destinations</Link>
            <Link href="/contact-us">Contact us</Link>
          </div>

          <div>
            <h4>Destination</h4>
            <p className="foot-location">
              Hurghada, Red Sea
              <br />
              Egypt
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rihla Horse Riding.</span>
          <span>Horseback experiences in Hurghada</span>
        </div>
      </div>
    </footer>
  );
}
