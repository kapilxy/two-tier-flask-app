"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "./ui/MotionWrapper";

const categoryIcons: Record<string, string> = {
  Frontend: "🎨",
  Backend: "⚙️",
  DevOps: "🔄",
  Cloud: "☁️",
  Databases: "🗄️",
  Tools: "🛠️",
};

const categoryGradients: Record<string, string> = {
  Frontend: "from-purple-500/10 to-pink-500/10",
  Backend: "from-green-500/10 to-emerald-500/10",
  DevOps: "from-orange-500/10 to-red-500/10",
  Cloud: "from-blue-500/10 to-cyan-500/10",
  Databases: "from-yellow-500/10 to-amber-500/10",
  Tools: "from-slate-500/10 to-gray-500/10",
};

const categoryAccents: Record<string, string> = {
  Frontend: "group-hover:border-purple-200 group-hover:bg-purple-50",
  Backend: "group-hover:border-green-200 group-hover:bg-green-50",
  DevOps: "group-hover:border-orange-200 group-hover:bg-orange-50",
  Cloud: "group-hover:border-blue-200 group-hover:bg-blue-50",
  Databases: "group-hover:border-yellow-200 group-hover:bg-yellow-50",
  Tools: "group-hover:border-slate-200 group-hover:bg-slate-50",
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading title="Skills & Technologies" subtitle="What I work with" />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <motion.div
                className="group relative p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${
                    categoryGradients[category.title] || "from-blue-500/10 to-cyan-500/10"
                  } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Glow border */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                <div className="absolute inset-0 rounded-2xl bg-white group-hover:bg-white/80 transition-colors duration-500" />

                <div className="relative z-10">
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300">
                      {categoryIcons[category.title] || "📦"}
                    </div>
                    <h3 className="text-lg font-bold text-primary-text">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: skillIndex * 0.05,
                          duration: 0.3,
                        }}
                        className={`px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-50 text-secondary-text border border-gray-100 
                          hover:text-primary-text transition-all duration-200 cursor-default
                          ${categoryAccents[category.title] || "group-hover:border-blue-200 group-hover:bg-blue-50"}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Skill count */}
                  <div className="mt-5 pt-4 border-t border-gray-50">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary-text">
                        {category.skills.length} technologies
                      </span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                              i < Math.min(category.skills.length - 1, 5)
                                ? "bg-gradient-to-r from-blue-500 to-cyan-400"
                                : "bg-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100/50">
            <span className="text-sm text-secondary-text">
              Always learning and exploring new technologies
            </span>
            <span className="text-lg">🚀</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
