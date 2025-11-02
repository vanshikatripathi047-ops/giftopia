import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGift, FaShoppingCart, FaUser, FaInstagram, FaSearch } from "react-icons/fa";
import CurrencySelector from "./CurrencySelector";
import "./animation.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 navbar glass-frosted transition-all duration-400 ${
        scrolled ? "navbar-scrolled shadow-2xl" : ""
      }`}
      style={{
        background: "rgba(255,255,255,0.87)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(180, 180, 180, 0.07)",
      }}
    >
      <div className="navbar-container flex items-center justify-between max-w-7xl mx-auto px-4 py-2">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 elegant-hover">
          <FaGift className="logo-icon text-yellow-600 text-3xl" />
          <span className="logo-text font-serif text-black text-2xl font-bold tracking-wide">Giftopia</span>
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="md:hidden focus:outline-none transition-all"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open Menu"
        >
          <svg width="28" height="28" fill="none">
            <rect width="100%" height="4" y="6" fill="#222" rx="2" />
            <rect width="100%" height="4" y="14" fill="#222" rx="2" />
            <rect width="100%" height="4" y="22" fill="#222" rx="2" />
          </svg>
        </button>

        {/* Navigation Links */}
        <ul className="navbar-links md:flex gap-8 items-center font-medium hidden md:flex">
          {[
            ["Home", "/"],
            ["Categories", "/categories"],
            ["Custom Hamper", "/custom-hamper"],
            ["Offers", "/Offers"],
            ["Our Story", "/ourstory"],
            ["Contact", "/contact"],
          ].map(([name, path]) => (
            <li key={name} className="relative group">
              <NavLink
                to={path}
                className="nav-link px-2 py-2 rounded-full font-poppins text-black transition-none"
                style={({ isActive }) => isActive ? { textDecoration: "underline" } : {}}
              >
                {name}
                {/* Underline effect for all except Home */}
                {name !== "Home" && (
                  <span className="absolute left-1/2 transform -translate-x-1/2 bottom-0 h-0.5 w-8 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="navbar-icons flex gap-4 items-center">
          <div className="relative">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="icon-link text-black hover:text-yellow-600 transition"
              aria-label="Search"
            >
              <FaSearch />
            </button>
            <input
              type="text"
              placeholder="Search gifts..."
              className={`absolute top-full mt-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-300 text-black placeholder-gray-600 focus:outline-yellow-600 max-w-xs shadow-inner transition-all duration-300 ease-in-out ${
                searchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}
              autoFocus={searchOpen}
              style={{ pointerEvents: searchOpen ? 'auto' : 'none' }}
            />
          </div>
          <CurrencySelector />
          <Link to="/cart" className="icon-link text-black hover:text-yellow-600 transition" aria-label="Cart">
            <FaShoppingCart />
          </Link>
          <Link to="/signin" className="icon-link text-black hover:text-yellow-600 transition" aria-label="Login">
            <FaUser />
          </Link>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="icon-link text-black hover:text-yellow-600 transition"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {menuOpen && (
        <ul className="md:hidden block absolute left-0 w-full bg-white py-4 shadow-lg border-b z-20">
          {[
            ["Home", "/"],
            ["Shop", "/shop"],
            ["Categories", "/categories"],
            ["Custom Hamper", "/custom-hamper"],
            ["Offers", "/Offers"],
            ["Our Story", "/ourstory"],
            ["Contact", "/contact"],
          ].map(([name, path]) => (
            <li key={name} className="border-b border-gray-200 last:border-0 group relative">
              <NavLink
                to={path}
                className="block px-6 py-3 font-poppins text-black transition-none"
                onClick={() => setMenuOpen(false)}
                style={({ isActive }) => isActive ? { textDecoration: "underline" } : {}}
              >
                {name}
                {name !== "Home" && (
                  <span className="absolute left-1/2 transform -translate-x-1/2 bottom-0 h-0.5 w-8 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </motion.nav>
  );
};

export default Navbar;
