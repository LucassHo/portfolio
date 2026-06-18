import { useState, useEffect } from "react";
import { personal } from "../data/portfolio.json";
import { Mail, Phone, MapPin, Linkedin, Github, Sun, Moon, ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import lucasPortrait from "../assets/images/Lucas.jpg"

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="relative w-full overflow-hidden pb-16 pt-24 md:pb-24 md:pt-32">
      {/* Background Decorative Blobs */}
      <div 
        id="bg-decoration-blur-1"
        className="absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-400/10 blur-[100px] dark:bg-sky-500/5 transition-colors duration-300 pointer-events-none" 
      />
      <div 
        id="bg-decoration-blur-2"
        className="absolute top-20 -right-20 h-[300px] w-[300px] rounded-full bg-violet-400/10 blur-[100px] dark:bg-purple-500/5 transition-colors duration-300 pointer-events-none" 
      />

      {/* Persistent Nav Indicator */}
      <nav 
        id="main-nav-bar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
          scrolled 
            ? "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-neutral-800" 
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <motion.a 
            id="nav-logo-link"
            href="#"
            className="font-mono text-sm font-semibold tracking-wider text-gray-700 dark:text-gray-200 flex items-center gap-1.5"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
            LUCAS HO
          </motion.a>

          <div className="flex items-center gap-6">
            <a href="#experience" className="text-xs font-semibold tracking-wide text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Experience
            </a>
            <a href="#projects" className="text-xs font-semibold tracking-wide text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="text-xs font-semibold tracking-wide text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Skills
            </a>
            {/* <a href="#contact" className="text-xs font-semibold tracking-wide text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              Contact
            </a> */}

            <div className="w-px h-4 bg-gray-200 dark:bg-neutral-800" />

            <button
              id="dark-mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
              className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-neutral-800 transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12">
          {/* Main Hero Copy */}
          <div className="flex-1 space-y-6">
            <div className="space-y-4">
              {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/55 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Available for Fall 2026 Opportunities
              </span> */}
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors">
                {personal.fullName}
              </h1>
              
              <h2 className="text-xl md:text-2xl font-medium text-teal-600 dark:text-teal-400 transition-colors">
                {personal.title} <span className="text-gray-300 dark:text-neutral-700">|</span> <span className="text-gray-500 dark:text-gray-400 font-normal">{personal.subTitle}</span>
              </h2>
            </div>

            <p className="text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
              I am a Computer Science & Data Science student at the University of British Columbia passionate about Machine Learning, Data Analytics, and Full-Stack Engineering. 
              I build data-driven systems and products with visual elegance and robust engineering behind them.
            </p>

            {/* Quick Links / Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a 
                id="btn-view-work"
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-all"
              >
                Browse Work
                <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* Quick Contact & Profile Block */}
          <div className="w-full md:w-[320px] bg-gray-50 dark:bg-neutral-900 p-6 rounded-2xl dark:border-neutral-800 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div id="hero-avatar-image-container" className="relative group/avatar overflow-hidden rounded-xl border border-gray-200/60 dark:border-neutral-800">
                <img 
                  id="hero-avatar-image"
                  src={lucasPortrait} 
                  alt="Lok To (Lucas) Ho" 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto aspect-3/4 object-cover object-center"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-3">
                  <span className="text-[10px] font-mono font-medium text-white tracking-wider">LOK TO (LUCAS) HO</span>
                </div> */}
              </div>
              <h3 className="font-mono text-xs font-semibold text-gray-400 tracking-wider">CONTACT DIRECTORY</h3>
              
              <div className="space-y-3">
                <a 
                  id="link-contact-email"
                  href={`mailto:${personal.email}`} 
                  className="flex items-center gap-3 text-xs text-gray-600 hover:text-teal-600 dark:text-gray-400 dark:hover:text-teal-400 transition-colors group"
                >
                  <span className="p-2 rounded-lg bg-white dark:bg-neutral-800 border border-gray-200/50 dark:border-neutral-800 group-hover:border-teal-300 dark:group-hover:border-teal-900 transition-colors">
                    <Mail size={13} className="text-gray-400 dark:text-gray-500" />
                  </span>
                  <span>{personal.email}</span>
                </a>

                <a 
                  id="link-contact-phone"
                  href={`tel:${personal.phone}`} 
                  className="flex items-center gap-3 text-xs text-gray-600 hover:text-teal-600 dark:text-gray-400 dark:hover:text-teal-400 transition-colors group"
                >
                  <span className="p-2 rounded-lg bg-white dark:bg-neutral-800 border border-gray-200/50 dark:border-neutral-800 group-hover:border-teal-300 dark:group-hover:border-teal-900 transition-colors">
                    <Phone size={13} className="text-gray-400 dark:text-gray-500" />
                  </span>
                  <span>{personal.phone}</span>
                </a>

                <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
                  <span className="p-2 rounded-lg bg-white dark:bg-neutral-800 border border-gray-200/50 dark:border-neutral-800">
                    <MapPin size={13} className="text-gray-400 dark:text-gray-500" />
                  </span>
                  <span>{personal.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200/40 dark:border-neutral-800/40 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">Social Accounts:</span>
              <div className="flex items-center gap-2">
                <a 
                  id="link-contact-linkedin"
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-11 min-w-11 rounded-lg bg-gray-50 hover:bg-blue-50 dark:bg-neutral-800 dark:hover:bg-blue-950/40 border border-gray-200 dark:border-neutral-700 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-all cursor-pointer flex items-center justify-center"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={14} />
                </a>
                <a 
                  id="link-contact-github"
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-11 min-w-11 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-neutral-800 dark:hover:bg-neutral-700/60 border border-gray-200 dark:border-neutral-700 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-all cursor-pointer flex items-center justify-center"
                  title="GitHub Profile"
                >
                  <Github size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
