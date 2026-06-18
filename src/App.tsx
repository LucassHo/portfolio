import { useState, useEffect } from "react";
import Header from "./components/Header";
import AboutEducation from "./components/AboutEducation";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectsShowcase from "./components/ProjectsShowcase";
import SkillsCloud from "./components/SkillsCloud";
import ContactForm from "./components/ContactForm";
import { Linkedin, Github, Mail, ArrowUp } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { personal } from "./data/portfolio.json";

export default function App() {
  // Dark mode initialized from local state or standard OS dark choice
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("lucas_portfolio_theme");
      if (saved) {
        return saved === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [showScrollTop, setShowScrollTop] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Sync dark class list on change
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("lucas_portfolio_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("lucas_portfolio_theme", "light");
    }
  }, [darkMode]);

  // Monitor viewport scan to toggle scroll-to-top buttons
  useEffect(() => {
    const trigger = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", trigger);
    return () => window.removeEventListener("scroll", trigger);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 dark:bg-neutral-950 dark:text-gray-200 transition-colors duration-300">
      
      {/* Dynamic Header & Bio Section */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Core Columns */}
      <main className="space-y-4">
        {/* Education Section */}
        <AboutEducation />

        {/* Work Timeline Experience section */}
        <ExperienceTimeline />

        {/* Interactive projects filtered showcase */}
        <ProjectsShowcase />

        {/* Language & Programming Skills cloud block */}
        <SkillsCloud />

        {/* Validated Contact form inquiry mailbox */}
        {/* <ContactForm /> */}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 dark:border-neutral-900 bg-gray-50/60 dark:bg-neutral-950 transition-colors">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 tracking-wide font-mono">
              LOK TO (LUCAS) HO &bull; PORTFOLIO
            </p>
            <p className="text-[10px] text-gray-400">
              UBC Computer Science Undergraduate &copy; {new Date().getFullYear()}
            </p>
          </div>

          {/* Social connections in footer */}
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
            <a 
              id="footer-email-link"
              href={`mailto:${personal.email}`} 
              className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              Email
            </a>
            <span className="text-gray-300 dark:text-neutral-800">/</span>
            <a 
              id="footer-github-link"
              href={personal.github} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              GitHub
            </a>
            <span className="text-gray-300 dark:text-neutral-800">/</span>
            <a 
              id="footer-linkedin-link"
              href={personal.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>

        </div>
      </footer>

      {/* Scroll-To-Top floating pointer */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
            className="fixed bottom-6 right-6 inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl bg-teal-500 hover:bg-teal-600 text-white shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer z-50"
            title="Scroll back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
