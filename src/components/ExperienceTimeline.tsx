import { experience } from "../data/portfolio.json";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ExperienceTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-16 md:py-24 border-t border-gray-100 dark:border-neutral-800/80 bg-neutral-50/35 dark:bg-neutral-900/10">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <Briefcase className="text-teal-500" size={20} />
              Professional Experience
            </h2>
          </div>
        </div>

        {/* Timeline Entries */}
        <div className="relative border-l border-gray-200 dark:border-neutral-800 ml-4 pl-8 space-y-12 py-3">
          
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id || idx}
              id={`exp-card-${exp.id}`}
              className="relative"
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, delay: idx * 0.05 }}
            >
              {/* Timeline Node Point */}
              <span className="absolute -left-[41px] top-1.5 w-[18px] h-[18px] rounded-full flex items-center justify-between border-4 bg-white dark:bg-neutral-950 border-teal-500 transition-colors" />

              {/* Experience Meta Headers */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex flex-wrap items-center gap-2">
                    {exp.role} 
                    <span className="text-gray-400 font-normal text-sm">at</span> 
                    <span className="text-teal-600 dark:text-teal-400">{exp.company}</span>
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-gray-400" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar size={12} className="text-gray-400" />
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bullet Descriptions */}
              <ul className="mt-4 space-y-2.5 text-sm text-gray-600 dark:text-gray-300 leading-relaxed list-none pl-0">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="relative pl-6 flex items-start gap-1">
                    <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-teal-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Experience Tech Badges */}
              <div className="mt-4 flex flex-wrap gap-1.5 pl-6">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md border bg-gray-50 dark:bg-neutral-900 text-gray-500 dark:text-gray-400 border-gray-200/40 dark:border-neutral-800/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
