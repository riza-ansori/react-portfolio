import React from "react";

export default function Footer({ person }) {
  return (
    <footer id="contact" className="py-12 text-center text-gray-600 dark:text-gray-300">
        <h3 className="text-lg font-semibold mb-4">Contact Me</h3>

        <p>
            <a 
                href={`mailto:${person.email}`} 
                target="_blank" rel="noopener noreferrer nofollow"
                className="hover:text-[#ffff01]"
            >
            {person.email}</a>
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-6">
            {Object.entries(person).map(([key, link]) =>
            key !== "email" ? (
                <a key={key} href={link} target="_blank" rel="noopener noreferrer nofollow" className="hover:text-[#ffff01]">
                {key}
                </a>
            ) : null
            )}
        </div>

        <p className="mt-8 text-sm">© {new Date().getFullYear()} — Riza</p>
    </footer>
  );
}
