import { skills } from "../data/portfolio.json";
import { Code2, Languages, Cpu, Check } from "lucide-react";

export default function SkillsCloud() {
  return (
    <section id="skills" className="py-16 md:py-24 border-t border-gray-100 dark:border-neutral-800/80 bg-neutral-50/20 dark:bg-neutral-900/10">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="space-y-2 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
            <Code2 className="text-teal-500" size={20} />
            Skills & Capabilities
          </h2>
        </div>

        {/* Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Programming Languages Block */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200/50 dark:border-neutral-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-500/20 dark:hover:border-teal-500/20 transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-200/40 dark:border-neutral-800/40">
                <span className="p-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
                  <Code2 size={15} />
                </span>
                <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-400">Programming Systems</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {skills.programming.map((prog, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-gray-50/50 dark:bg-neutral-800/60 rounded-xl"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{prog}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* <p className="mt-6 text-[10px] font-medium text-gray-400 leading-relaxed">
              Focusing on type-safety (TypeScript), scientific analysis (Python, R), and hardware-level performance (C++).
            </p> */}
          </div>

          {/* Natural Languages Block */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200/50 dark:border-neutral-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-500/20 dark:hover:border-teal-500/20 transition-all duration-300">
            <div className="space-y-4 w-full">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-200/40 dark:border-neutral-800/40">
                <span className="p-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
                  <Languages size={15} />
                </span>
                <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-400">Spoken Languages</h3>
              </div>

              <div className="space-y-2.5">
                {skills.languages.map((lang, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-gray-50/50 dark:bg-neutral-800/60 rounded-xl border border-gray-100/10 dark:border-neutral-800/20">
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{lang.name}</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 border border-teal-100/30 dark:border-teal-900/20">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* <p className="mt-6 text-[10px] font-medium text-gray-400 leading-relaxed">
              Trilingual verbal agility enabling global collaboration and remote team structures seamlessly.
            </p> */}
          </div>

          {/* Academic Interests / Focus */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200/50 dark:border-neutral-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-teal-500/20 dark:hover:border-teal-500/20 transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-gray-200/40 dark:border-neutral-800/40">
                <span className="p-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
                  <Cpu size={15} />
                </span>
                <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-gray-400">Research & Focus</h3>
              </div>

              <div className="flex flex-col gap-2">
                {skills.interests.map((interest, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-gray-50/50 dark:bg-neutral-800/60 rounded-xl"
                  >
                    <Check size={12} className="text-teal-500" />
                    <span className="text-xs font-medium text-gray-800 dark:text-gray-200">{interest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* <p className="mt-6 text-[10px] font-medium text-gray-400 leading-relaxed">
              Deep interest in engineering algorithms, scalable dataset design, and statistical data mining.
            </p> */}
          </div>

        </div>

      </div>
    </section>
  );
}
