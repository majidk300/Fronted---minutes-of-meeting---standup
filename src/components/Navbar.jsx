import React, { useState } from "react";
import { useTheme } from "../context/theme-context";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const {styles} = useTheme();

  return (
    <nav
      className={`relative h-[70px] w-full flex items-center justify-between
      px-6 md:px-16 lg:px-24 xl:px-32 shadow z-50
      ${styles.navbarBg} ${styles.text}`}
    >
      {/* Logo */}
      <div className="font-bold text-xl cursor-pointer">
      <Link to="/"><img class="w-40 relative top-0.5" src="/minutesofmeetinglogo.png" alt="image description" /></Link>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-8 md:pl-28 font-medium">
        <Link to="/">
          <li className="cursor-pointer hover:opacity-70">Home</li>
        </Link>
        <li className="cursor-pointer hover:opacity-70">Services</li>
        <li className="cursor-pointer hover:opacity-70">Portfolio</li>
        <li className="cursor-pointer hover:opacity-70">Pricing</li>
      </ul>

      {/* Right Section */}
      <div className="hidden md:flex items-center gap-4">
        <Link to="/login">
          <button
            className={`px-6 py-2 rounded-full transition ${styles.btnBg} ${styles.secondaryBtn}`}
          >
            Get started
          </button>
        </Link>

        {/* Theme Toggle */}
        {/* <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="px-3 py-2 border rounded-full text-sm"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button> */}
      </div>

      {/* Mobile Menu Button (Animated Bars) */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden relative flex flex-col justify-center items-center w-8 h-8 z-50 cursor-pointer"
        aria-label="menu"
      >
        {/* Top bar */}
        <span
          className={`absolute h-[2px] w-6 bg-current transform transition-all duration-300 ease-in-out
            ${open ? "rotate-45 translate-y-0" : "-translate-y-2"}`}
        />
        {/* Middle bar */}
        <span
          className={`absolute h-[2px] w-6 bg-current transition-all duration-300 ease-in-out
            ${open ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"}`}
        />
        {/* Bottom bar */}
        <span
          className={`absolute h-[2px] w-6 bg-current transform transition-all duration-300 ease-in-out
            ${open ? "-rotate-45 translate-y-0" : "translate-y-2"}`}
        />
      </button>

      {/* Mobile Dropdown (Animated) */}
      <div
        className={`absolute top-[70px] left-0 w-full md:hidden shadow overflow-hidden
        ${styles.navbarBg} ${styles.text}
        transition-all duration-300 ease-in-out
        ${
          open
            ? "max-h-96 opacity-100 pointer-events-auto"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col space-y-4 font-medium p-6">
          <Link to="/">
          <li className="cursor-pointer hover:opacity-70">Home</li>
        </Link>
          <li
            className="cursor-pointer hover:opacity-70"
            onClick={() => setOpen(false)}
          >
            Services
          </li>
          <li
            className="cursor-pointer hover:opacity-70"
            onClick={() => setOpen(false)}
          >
            Portfolio
          </li>
          <li
            className="cursor-pointer hover:opacity-70"
            onClick={() => setOpen(false)}
          >
            Pricing
          </li>

          {/* Mobile: Theme toggle + CTA */}
          <li className="pt-2 border-t border-current/20 flex items-center gap-4">
            <Link to="/login">
              <button
                className={`px-6 py-2 rounded-full transition ${styles.secondaryBtn}`}
              >
                Get started
              </button>
            </Link>
            {/* <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="px-3 py-2 border rounded-full text-sm"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button> */}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
