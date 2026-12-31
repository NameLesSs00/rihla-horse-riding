"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";

import { Link, usePathname } from "@/src/i18n/navigation";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getMailtoHref,
  getSiteSetting,
  getSiteSocialLinks,
  getTelHref,
} from "@/src/shared/config/site-settings";
import { useCartStore } from "@/src/store/use-cart-store";
import { useSavedTripsStore } from "@/src/store/use-saved-trips-store";

const subscribeToHydration = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
}

const navItems = [
  { href: "/", label: "Home", trackActive: true },
  { href: "/trips", label: "Our Rides", trackActive: true },
  { href: "/experiences", label: "Destinations", trackActive: true },
  { href: "/about", label: "About Us", trackActive: true },
  { href: "/gallery", label: "Gallery", trackActive: true },
  { href: "/blogs", label: "Blogs", trackActive: true },
  { href: "/faq", label: "FAQs", trackActive: true },
] as const;

export function RihlaHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const hydrated = useHydrated();
  const settings = useSiteSettings();
  const brandName =
    getSiteSetting(settings, "site.brand.name") || "Soul Horses Hurghada";
  const topbarLocation =
    getSiteSetting(settings, "site.contact.address.full") ||
    "Hurghada, Red Sea, Egypt";
  const cartItemsCount = useCartStore((state) => state.items.length);
  const savedItemsCount = useSavedTripsStore(
    (state) => state.savedTripIds.length,
  );
  const visibleCartCount = hydrated ? cartItemsCount : 0;
  const visibleSavedCount = hydrated ? savedItemsCount : 0;

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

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
            {topbarLocation}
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
          <Link className="logo" href="/" aria-label={`${brandName} home`}>
            <Image
              src="/brand/soul-horses-mark.png"
              alt={brandName}
              width={64}
              height={64}
              className="h-14 w-14 shrink-0 object-contain"
              priority
              unoptimized
            />
            <span className="brand">
              Soul Horses<small>Hurghada</small>
            </span>
          </Link>

          <motion.div
            id="navlinks"
            className="navlinks"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.08 }}
          >
            {navItems.map((item) => {
              const active = item.trackActive && isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "active" : ""}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              );
            })}
          </motion.div>

          <div className="nav-actions">
            <Link
              href="/saved-trips"
              className={`nav-cart-link ${isActive("/saved-trips") ? "active" : ""}`}
              aria-label={`Saved trips${visibleSavedCount > 0 ? `, ${visibleSavedCount} saved` : ""}`}
            >
              <Heart size={20} strokeWidth={2} aria-hidden="true" />
              {visibleSavedCount > 0 ? (
                <span className="nav-cart-badge">{visibleSavedCount}</span>
              ) : null}
            </Link>

            <Link
              href="/cart"
              className={`nav-cart-link ${isActive("/cart") ? "active" : ""}`}
              aria-label={`Open cart${visibleCartCount > 0 ? `, ${visibleCartCount} items` : ""}`}
            >
              <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
              {visibleCartCount > 0 ? (
                <span className="nav-cart-badge">{visibleCartCount}</span>
              ) : null}
            </Link>

            <motion.div
              className="nav-cta-wrap"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35, delay: 0.16 }}
            >
              <Link className="button book-now" href="/contact-us">
                Contact us
              </Link>
            </motion.div>

            <button
              type="button"
              id="menuButton"
              className="menu-button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-sidebar"
              aria-label={isMenuOpen ? "Close menu" : "Toggle menu"}
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              {isMenuOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            className="mobile-drawer-backdrop"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            onClick={closeMenu}
          >
            <motion.aside
              id="mobile-sidebar"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-drawer-head">
                <Link
                  className="logo"
                  href="/"
                  aria-label="Soul Horses Hurghada home"
                  onClick={closeMenu}
                >
                  <Image
                    src="/brand/soul-horses-mark.png"
                    alt="Soul Horses Hurghada"
                    width={52}
                    height={52}
                    className="h-12 w-12 shrink-0 object-contain"
                    unoptimized
                  />
                  <span className="brand">
                    Soul Horses<small>Hurghada</small>
                  </span>
                </Link>
                <button
                  type="button"
                  className="close"
                  aria-label="Close menu"
                  onClick={closeMenu}
                >
                  ×
                </button>
              </div>

              <div className="mobile-drawer-links">
                {navItems.map((item) => {
                  const active = item.trackActive && isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={active ? "active" : ""}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/saved-trips"
                  className={isActive("/saved-trips") ? "active" : ""}
                  aria-current={isActive("/saved-trips") ? "page" : undefined}
                  onClick={closeMenu}
                >
                  Saved Trips
                  {visibleSavedCount > 0 ? ` (${visibleSavedCount})` : ""}
                </Link>
                <Link
                  href="/cart"
                  className={isActive("/cart") ? "active" : ""}
                  aria-current={isActive("/cart") ? "page" : undefined}
                  onClick={closeMenu}
                >
                  Cart{visibleCartCount > 0 ? ` (${visibleCartCount})` : ""}
                </Link>
              </div>

              <div className="mobile-drawer-footer">
                <Link className="button" href="/contact-us" onClick={closeMenu}>
                  Contact us
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function RihlaFooter() {
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const brandName =
    getSiteSetting(settings, "site.brand.name") || "Soul Horses Hurghada";
  const brandTagline =
    getSiteSetting(settings, "site.brand.tagline") ||
    "Horseback experiences in Hurghada";
  const addressFull =
    getSiteSetting(settings, "site.contact.address.full") ||
    "Hurghada, Red Sea, Egypt";
  const mapsUrl = getHttpUrl(getSiteSetting(settings, "site.contact.mapsUrl"));
  const primaryPhoneDisplay =
    getSiteSetting(settings, "site.contact.phones.primaryDisplay") ||
    getSiteSetting(settings, "site.contact.phones.primary");
  const primaryPhoneHref = getTelHref(
    getSiteSetting(settings, "site.contact.phones.primary"),
  );
  const primaryEmail = getSiteSetting(settings, "site.contact.emails.primary");
  const primaryEmailHref = getMailtoHref(primaryEmail);
  const socialLinks = getSiteSocialLinks(settings);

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
            <Link className="logo" href="/" aria-label={`${brandName} home`}>
              <Image
                src="/brand/soul-horses-mark.png"
                alt={brandName}
                width={72}
                height={72}
                className="h-16 w-16 shrink-0 object-contain"
                unoptimized
              />
              <span className="brand">
                Soul Horses<small>Hurghada</small>
              </span>
            </Link>
            <p>
              Your gateway to horseback adventures between Hurghada&apos;s Red
              Sea and the Egyptian desert.
            </p>
            {socialLinks.length > 0 ? (
              <div className="footer-socials" aria-label="Social media links">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      title={link.name}
                      data-social={link.name.toLowerCase()}
                      className="footer-social-link"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div>
            <h4>Quick links</h4>
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/trips">Featured trips</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/blogs">Blogs</Link>
            <Link href="/faq">FAQs</Link>
          </div>

          <div>
            <h4>Our experiences</h4>
            <Link href="/trips">All rides</Link>
            <Link href="/experiences">Destinations</Link>
            <Link href="/contact-us">Contact us</Link>
          </div>

          <div>
            <h4>Contact &amp; Location</h4>
            {mapsUrl ? (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="foot-location"
              >
                {addressFull}
              </a>
            ) : (
              <p className="foot-location">{addressFull}</p>
            )}
            {primaryPhoneDisplay && primaryPhoneHref ? (
              <a href={primaryPhoneHref}>{primaryPhoneDisplay}</a>
            ) : null}
            {primaryEmail && primaryEmailHref ? (
              <a href={primaryEmailHref}>{primaryEmail}</a>
            ) : null}
          </div>
        </motion.div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {brandName}.</span>
          <span>{brandTagline}</span>
        </div>
      </div>
    </motion.footer>
  );
}
