
import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Marquee from "./components/Marquee/Marquee";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Journey from "./components/Journey/Journey";
import Certificates from "./components/Certificates/Certificates";
import Beyond from "./components/Beyond/Beyond";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Storage may be unavailable in restricted browsing modes.
    }
  }, [theme]);

  const toggleTheme = () => {
    const updateTheme = () => {
      setTheme((current) =>
        current === "dark" ? "light" : "dark"
      );
    };

    // Fallback untuk browser yang belum mendukung API
    if (!document.startViewTransition) {
      updateTheme();
      return;
    }

    document.startViewTransition(updateTheme);
  };

  return (
    <div className={`app theme-${theme}`} data-theme={theme}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero theme={theme} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Beyond />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
