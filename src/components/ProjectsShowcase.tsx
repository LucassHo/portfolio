import { projects } from "../data/portfolio.json";
import { FolderGit2, Sparkles, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ProjectsShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-gray-100 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="mb-12">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <FolderGit2 className="text-teal-500" size={20} />
              Featured Projects
            </h2>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => {
            const hasLink = !!project.link;
            const projectUrl = project.link || "#projects";

            return (
              <motion.div
                key={project.id || index}
                id={`project-card-${project.id}`}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.05 }}
                className="group relative bg-linear-to-br from-white to-gray-50/30 dark:from-neutral-900 dark:to-neutral-900/40 border border-gray-200/50 dark:border-neutral-800/80 rounded-2xl p-6 md:p-8 hover:border-teal-500/30 dark:hover:border-teal-500/30 shadow-xs hover:shadow-xs transition-all duration-300"
              >
                {/* Visual Category Label & Link indicator */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-[10px] bg-teal-50 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400 px-2.5 py-0.5 rounded-md font-semibold tracking-wider uppercase border border-teal-100/30 dark:border-teal-900/10">
                    {project.category}
                  </span>
                  
                  <div className="flex items-center gap-3">
                    {project.tags.includes("Full-Stack") && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-500 dark:text-amber-400 font-mono">
                        <Sparkles size={11} />
                        FULL PLATFORM
                      </span>
                    )}

                    <a
                      href={projectUrl}
                      target={hasLink ? "_blank" : undefined}
                      rel={hasLink ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-teal-500 dark:hover:text-teal-400 transition-colors font-mono font-semibold"
                      title={hasLink ? "Open Project Repository" : "No link provided, stays on portfolio"}
                    >
                      <span>{hasLink ? "Explore" : "Portfolio"}</span>
                      <ArrowUpRight size={14} className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Title */}
                <a
                  href={projectUrl}
                  target={hasLink ? "_blank" : undefined}
                  rel={hasLink ? "noreferrer" : undefined}
                  className="inline-block rounded group-hover:text-teal-600 dark:group-hover:text-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900"
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                </a>

                {/* Bullets lists */}
                <ul className="mt-4 space-y-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed pl-0">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="relative pl-6 flex items-start gap-1">
                      <span className="absolute left-0 top-2.5 w-1.5 h-1.5 rounded-full bg-teal-500/80 dark:bg-teal-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technology Pill Badges */}
                <div className="mt-6 pt-5 border-t border-gray-200/40 dark:border-neutral-800/40 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-white dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
