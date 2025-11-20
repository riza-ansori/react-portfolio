import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";

const shakeVariant = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: [0, -8, 8, -4, 4, 0],
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function ToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
        variants={shakeVariant}
        initial="hidden"
        animate={show ? "show" : "hidden"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`
            fixed bottom-6 right-6
            w-12 h-12
            flex items-center justify-center
            rounded-full
            backdrop-blur-xl
            bg-[#ffff01]/40 dark:bg-[#ffff01]/30
            border border-white/20 dark:border-white/10
            shadow-lg
            text-black dark:text-white
            transition-all
            hover:bg-[#ffff01]/30 dark:hover:bg-[#ffff01]/20
            hover:shadow-yellow-300/40
            ${show ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        >
        <ChevronUp size={22} strokeWidth={2.4} />
    </motion.button>

  );
}
