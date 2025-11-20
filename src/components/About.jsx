import React from "react";
import Reveal from "./Reveal";

export default function About({ data }) {
  return (
    <section id="about-me" className="py-24 px-6 max-w-6xl mx-auto">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          {data.titleAbout}
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <img
            src={data.urlPortrait}
            className="w-full rounded-xl shadow-lg"
            alt="portrait"
            loading="lazy"
          />
        </Reveal>

        <Reveal>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-300">
              {data.subtitleAbout}
            </h3>

            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              {data.paragraphs.map((p, index) => (
                <p key={index}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
