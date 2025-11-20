import React, { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/img/logo.webp";
import { Link } from "react-router-dom";

export default function Navigation({ darkMode, setDarkMode }) {
  const [openMenu, setOpenMenu] = useState(false);

  const navLinks = [
    { name: "About", href: "#about-me" },
    { name: "Experience", href: "#experience" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-white/10 dark:border-black/20">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-6">

        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="logo" className="h-10 w-auto rounded-md shadow" loading="lazy" />
        </Link>

        <ul className="hidden md:flex gap-10 text-lg font-medium">
          {navLinks.map((item, i) => (
            <li key={i}>
              <a
                href={item.href}
                className="hover:text-[#ffff01] transition"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-[#ffff01]/30 dark:hover:bg-[#ffff01]/20 transition"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="
              md:hidden 
              absolute top-[75px] left-0 
              w-full h-[calc(100vh-75px)]
              bg-white/70 dark:bg-black/70 
              backdrop-blur-md 
              border-t border-white/10 dark:border-black/20
              flex flex-col items-center
            "
          >
            <ul className="flex flex-col text-center pt-6 space-y-3 text-lg">
              {navLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    onClick={() => setOpenMenu(false)}
                    className="block py-2 hover:text-[#ffff01] transition"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
