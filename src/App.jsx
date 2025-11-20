import React, { useEffect, useState, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ToTop from "./components/ToTop";
import data from "./data/data";

const Home = lazy(() => import("./pages/Home"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <Router>
      <div className="bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />

        <Suspense fallback={<div className="text-white p-10">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home data={data} />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
          </Routes>
        </Suspense>

        <Footer person={data.person} />
        <ToTop />
      </div>
    </Router>
  );
}

export default App;
