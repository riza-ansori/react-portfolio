/* Hero Banner */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Banner({ msg, urlBanner }) {
  const [typed, setTyped] = useState("");

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(msg.slice(0, i));
      i++;
      if (i > msg.length) clearInterval(interval);
    }, 60);

    return () => clearInterval(interval);
  }, [msg]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-28 overflow-hidden">
        <div className="absolute inset-0">
            <img
                src={urlBanner}
                alt="banner"
                className="w-full h-full object-cover animated-zoom"
                loading="eager"
            />

            <div className="absolute inset-0 bg-black/40 dark:bg-black/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-black/100 via-transparent"></div>
        </div>

        <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight drop-shadow-lg"
        >
            {typed}
            <span className="ml-1 border-r-4 border-[#ffff01] animate-pulse"></span>
        </motion.h1>

        <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: msg.length * 0.06 + 0.3, duration: 1 }}
            className="mt-6 text-lg md:text-xl text-gray-200 relative z-10"
            >
            Welcome to my portfolio
        </motion.p>

        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 text-white animate-bounce cursor-pointer text-2xl"
        >
            <a href="#about-me"><span>↓</span></a>
        </motion.div>

    </section>
  );
}
