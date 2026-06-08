import { education } from "../data/portfolio.json";
import { GraduationCap, Award, BookOpen, Library, CheckCircle } from "lucide-react";

export default function AboutEducation() {
  const edu = education[0];

  return (
    <section id="education" className="py-12 border-t border-gray-100 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Section Heading Left Rail */}
          <div className="md:col-span-4 space-y-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <GraduationCap className="text-teal-500" size={20} />
              Education
            </h2>
          </div>

          {/* Academic Main Body Card */}
          <div className="md:col-span-8 bg-linear-to-br from-white to-gray-50/50 dark:from-neutral-900 dark:to-neutral-900/60 p-6 md:p-8 rounded-2xl border border-gray-200/50 dark:border-neutral-800/60 shadow-xs relative overflow-hidden group">
            
            {/* Top Ribbon */}
            <div className="absolute top-0 right-0 p-4">
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/20">
                GPA: {edu.gpa}
              </span>
            </div>

            {/* University Title */}
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors group-hover:text-teal-600 dark:group-hover:text-teal-400 duration-200">
                {edu.institution}
              </h3>
              <div className="flex items-center justify-between text-xs font-medium text-gray-500 dark:text-gray-400">
                <span>{edu.location}</span>
                <span className="font-mono">{edu.period}</span>
              </div>
            </div>

            {/* Degree Information */}
            <div className="mt-6 flex flex-col md:flex-row gap-4 justify-between border-t border-b border-gray-200/40 dark:border-neutral-800/40 py-4">
              <div className="space-y-1 flex-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-wider">DEGREE OBTAINING</span>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {edu.degree}
                </p>
              </div>

              <div className="space-y-1 flex-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-wider">MAJOR / SPECIALIZATION</span>
                <p className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                  {edu.major}
                </p>
              </div>

              <div className="space-y-1 flex-1">
                <span className="font-mono text-[10px] text-gray-400 tracking-wider">ACADEMIC MINOR</span>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                  {edu.minor}
                </p>
              </div>
            </div>

            {/* Academic Interests & Track */}
            <div className="mt-6 space-y-3">
              <h4 className="font-mono text-[10px] text-gray-400 tracking-wider flex items-center gap-1.5 uppercase">
                <BookOpen size={11} className="text-teal-500" />
                Undergraduate Scientific Focus
              </h4>
              <div className="flex flex-wrap gap-2">
                {edu.interests.map((interest, idx) => (
                  <span 
                    key={idx} 
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-neutral-800 dark:text-gray-300 border border-gray-200/20 dark:border-neutral-700/20"
                  >
                    <CheckCircle size={10} className="text-teal-500" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
