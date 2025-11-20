import React from "react";
import Banner from "../components/Banner";
import About from "../components/About";
import Experience from "../components/Experience";
import Portfolio from "../components/Portfolio";
import { Link } from "react-router-dom";

export default function Home({ data }) {
  return (
    <>
        <Banner msg={data.msg} urlBanner={data.urlBanner} />
        <About data={data} />
        <Experience data={data} />

        <Portfolio projects={data.projects.slice(0, 6)} title="Featured Projects" />

        <div className="text-center mt-10">
            <Link
                to="/portfolio"
                className="inline-block px-6 py-3 bg-[#ffff01] text-black rounded-lg font-semibold hover:bg-yellow-400 transition"
            >
                View All Portfolio →
            </Link>
        </div>
    </>
  );
}
