import PortfolioCard from "./PortfolioCard";
import Reveal from "./Reveal";

export default function Portfolio({ projects, title }) {
  return (
    <section id="portfolio" className="py-20 px-6 portfolio-section">
        <div className="max-w-6xl mx-auto relative">
            <h2 className="text-center text-3xl font-bold mb-12">
                {title}
            </h2>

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
  );
}
