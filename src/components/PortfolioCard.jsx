import { motion } from "framer-motion";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";

export default function PortfolioCard({ img, title, content, link }) {
  return (
        <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="
                rounded-2xl
                p-5 flex flex-col min-h-[450px]
                backdrop-blur-xl
                bg-white/10 dark:bg-white/5
                border border-white/20 dark:border-white/10
                shadow-xl
                hover:bg-[#ffff01]/40 dark:hover:bg-[#ffff01]/30
                transition-all duration-300 cursor-pointer
            "
        >
      
        <div className="w-full h-48 overflow-hidden rounded-lg mb-4">
            <img
                src={img}
                alt={title}
                className="w-full h-full object-cover"
                loading="lazy"
            />
        </div>

        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
            {content}
        </p>

        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="
                mt-auto w-full
                flex items-center justify-center gap-2
                py-2.5 px-4 
                rounded-xl text-sm font-medium
                backdrop-blur-md
                bg-white/10 dark:bg-white/5
                border border-white/30 dark:border-white/10
                text-white dark:text-gray-200
                transition-all duration-300
            "
        >
            Visit Website
            <ArrowUpRight size={16} className="inline-block" />
        </a>
    </motion.div>
  );
}
