"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#videos" },
  { label: "Blog", href: "/blog", external: true },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18 lg:h-20">
        <button onClick={() => scrollTo("hero")} className="flex items-center gap-3">
          <img
            src="/images/logo-bk.png"
            alt="BOUKHARI HOME"
            className="h-10 w-auto object-contain"
          />
        </button>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((l) =>
            l.external ? (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-charcoal/70 hover:text-sage transition-colors duration-300 tracking-wide"
              >
                {l.label}
              </Link>
            ) : (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href.slice(1))}
                className="text-sm text-charcoal/70 hover:text-sage transition-colors duration-300 tracking-wide"
              >
                {l.label}
              </button>
            )
          )}
          <button
            onClick={() => scrollTo("contact")}
            className="btn-primary text-sm"
          >
            Demander un devis
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative w-7 h-6 flex flex-col justify-center gap-1.5"
          aria-label="Menu"
        >
          <span className={`block h-0.5 w-6 bg-charcoal transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1" : ""}`} />
          <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${menuOpen ? "opacity-0" : "w-4"}`} />
          <span className={`block h-0.5 w-6 bg-charcoal transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass overflow-hidden"
          >
            <div className="px-4 pb-6 pt-2 flex flex-col gap-4">
              {navLinks.map((l) =>
                l.external ? (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-base text-charcoal/70 hover:text-sage transition-colors py-2"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <button
                    key={l.href}
                    onClick={() => scrollTo(l.href.slice(1))}
                    className="text-base text-charcoal/70 hover:text-sage transition-colors py-2"
                  >
                    {l.label}
                  </button>
                )
              )}
              <button
                onClick={() => scrollTo("contact")}
                className="btn-primary text-center"
              >
                Demander un devis
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
