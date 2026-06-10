import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
    }
  }, []);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");

    document.title = "Glaritta's Portfolio";
  }, [darkMode]);

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      
      <button
        className="theme-btn"
        onClick={() => setDarkMode(prev => !prev)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

    </div>
  );
}
export default App;