import React from "react";
import PortfolioCard from "../components/PortfolioCard";
import Reveal from "../components/Reveal";
import data from "../data/data";

export default function PortfolioPage() {
  const { projects, titlePortfolio } = data;

  return (
    <div>
        <section className="relative min-h-[40vh] flex flex-col justify-center items-center text-center px-6 pt-28 overflow-hidden portfolio-section">
            <h1 className="relative z-10 text-center text-4xl font-bold mb-12">
                {titlePortfolio}
            </h1>
        </section>
        <section className="min-h-screen py-20 px-6">
        <div className="max-w-6xl mx-auto relative">
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
            {projects.map((item, index) => (
                <Reveal key={index}>
                <PortfolioCard
                    img={item.img}
                    title={item.title}
                    content={item.content}
                    link={item.link}
                />
                </Reveal>
            ))}
            </div>
        </div>
        </section>
    </div>
  );
}
