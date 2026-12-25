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
          <a href="#faq">Need help planning your ride?</a>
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
            <a href="#experiences" onClick={closeMenu}>
              Our Rides
            </a>
            <a href="#featured" onClick={closeMenu}>
              Featured Trips
            </a>
            <a href="#our-story" onClick={closeMenu}>
              About Us
            </a>
            <a href="#gallery" onClick={closeMenu}>
              Gallery
            </a>
            <a href="#reviews" onClick={closeMenu}>
              Reviews
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQs
            </a>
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

          <a className="button book-now" href="#ride-booking">
            Book your ride
          </a>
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
            <a href="#home">Home</a>
            <a href="#our-story">About us</a>
            <a href="#featured">Featured trips</a>
            <a href="#gallery">Gallery</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQs</a>
          </div>

          <div>
            <h4>Our experiences</h4>
            <a href="#experiences">Sea horse riding</a>
            <a href="#experiences">Desert horse riding</a>
            <a href="#ride-booking">Ride enquiry</a>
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
