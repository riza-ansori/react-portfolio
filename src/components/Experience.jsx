import React from "react";
import Reveal from "./Reveal";
import ProgressBar from "./ProgressBar";

export default function Experience({ data }) {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto" id="experience">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          {data.titleExperience}
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-12">

        <Reveal>
          <div className="space-y-4">
            {data.todos.map((job, index) => (
              <p
                key={index}
                className="text-gray-700 dark:text-gray-300 leading-relaxed"
              >
                {job.text}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div>
            <ProgressBar title="Frontend" value={80} />
            <ProgressBar title="Web Design" value={78} />
            <ProgressBar title="SEO" value={60} />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
