import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "./Icons.jsx";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Legacy", href: "/our-legacy" },
  { label: "Team", href: "/team" },
  { label: "Our Partners", href: "/partners" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: 1.55,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-md border-b ${
        scrolled
          ? "bg-black/90 border-white/10"
          : "bg-black/60 border-white/5"
      }`}
    >
      <div className="max-w-8xl mx-auto px-8 h-24 flex items-center justify-between">

        {/* LOGO */}
        <a
          href="/"
          className="flex items-center select-none group"
        >
          <img
            src="/x.png"
            alt="TEDx PCU"
            className="w-[195px] h-auto transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <ul className="hidden md:flex items-center gap-10">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-white/70 hover:text-white text-base font-medium tracking-wide transition-colors duration-200 relative group"
              >
                {link.label}

                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ted-red group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* SCHEDULE BUTTON */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#schedule"
            className="px-7 py-3 bg-ted-red hover:bg-ted-redDark text-white text-sm font-semibold rounded-full transition-colors duration-200"
          >
            Schedule
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden bg-black/95 backdrop-blur-md transition-[max-height] duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="px-6 pb-6 space-y-4">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="block text-white/80 hover:text-white text-base font-medium py-2 border-b border-white/10 transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}

          <li>
            <a
              href="#schedule"
              className="block text-center px-4 py-3 bg-ted-red text-white font-semibold rounded-full mt-4"
              onClick={() => setOpen(false)}
            >
              Learn More
            </a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}