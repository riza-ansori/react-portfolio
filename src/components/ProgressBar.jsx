import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function ProgressBar({ title, value }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div ref={ref} className="mb-6">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      <div className="w-full h-3 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${value}%` : 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="h-full bg-black dark:bg-white"
        />
      </div>
    </div>
  );
}
