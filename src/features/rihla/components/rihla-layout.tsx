"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Link, usePathname } from "@/src/i18n/navigation";

export function RihlaHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <motion.div
        className="topbar"
        initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
      >
        <div className="wrap topbar-inner">
          <span>
            <i className="location-mark" aria-hidden="true" />
            Hurghada, Red Sea, Egypt
          </span>
          <Link href="/faq">Need help planning your ride?</Link>
        </div>
      </motion.div>
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
      >
        <nav className="wrap nav" aria-label="Main navigation">
          <Link className="logo" href="/" aria-label="Rihla Horse Riding home">
            <span className="logo-mark" aria-hidden="true">
              R
            </span>
            <span className="brand">
              rihla.<small>Horse riding Hurghada</small>
            </span>
          </Link>

          <motion.div
            id="navlinks"
            className={`navlinks ${isMenuOpen ? "open" : ""}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.08 }}
          >
            <Link
              href="/"
              className={isActive("/") ? "active" : ""}
              aria-current={isActive("/") ? "page" : undefined}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              href="/trips"
              className={isActive("/trips") ? "active" : ""}
              aria-current={isActive("/trips") ? "page" : undefined}
              onClick={closeMenu}
            >
              Our Rides
            </Link>
            <Link href="/#featured" onClick={closeMenu}>
              Featured Trips
            </Link>
            <Link
              href="/about"
              className={isActive("/about") ? "active" : ""}
              aria-current={isActive("/about") ? "page" : undefined}
              onClick={closeMenu}
            >
              About Us
            </Link>
            <Link
              href="/gallery"
              className={isActive("/gallery") ? "active" : ""}
              aria-current={isActive("/gallery") ? "page" : undefined}
              onClick={closeMenu}
            >
              Gallery
            </Link>
            <Link href="/#reviews" onClick={closeMenu}>
              Reviews
            </Link>
            <Link
              href="/faq"
              className={isActive("/faq") ? "active" : ""}
              aria-current={isActive("/faq") ? "page" : undefined}
              onClick={closeMenu}
            >
              FAQs
            </Link>
          </motion.div>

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

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.16 }}
          >
          <Link className="button book-now" href="/trips">
            Book your ride
          </Link>
          </motion.div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className="mobile-navlinks"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeInOut" }}
          >
            <div className="mobile-navlinks-inner">
              <Link href="/" onClick={closeMenu}>Home</Link>
              <Link href="/trips" onClick={closeMenu}>Our Rides</Link>
              <Link href="/#featured" onClick={closeMenu}>Featured Trips</Link>
              <Link href="/about" onClick={closeMenu}>About Us</Link>
              <Link href="/gallery" onClick={closeMenu}>Gallery</Link>
              <Link href="/#reviews" onClick={closeMenu}>Reviews</Link>
              <Link href="/faq" onClick={closeMenu}>FAQs</Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function RihlaFooter() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.footer
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
    >
      <div className="wrap">
        <motion.div
          className="footer-content"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: 0.08 }}
        >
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
        </motion.div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rihla Horse Riding.</span>
          <span>Horseback experiences in Hurghada</span>
        </div>
      </div>
    </motion.footer>
  );
}
