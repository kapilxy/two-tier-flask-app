"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import { FadeUp } from "./ui/MotionWrapper";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading title="Experience" subtitle="My journey" />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
            <motion.div
              className="w-full h-full bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-500/20"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformOrigin: "top" }}
            />
          </div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30 ring-4 ring-white" />
                </motion.div>

                {/* Content card */}
                <FadeUp
                  delay={index * 0.1}
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:pr-0 md:mr-auto" : "md:pl-0 md:ml-auto"
                  }`}
                >
                  <motion.div
                    className="group relative p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
                    whileHover={{ y: -3 }}
                  >
                    {/* Hover gradient overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/[0.02] to-cyan-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Glow border on hover */}
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blue-500/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                    <div className="absolute inset-0 rounded-2xl bg-white" />

                    <div className="relative z-10">
                      {/* Duration badge */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-4">
                        <svg className="w-3.5 h-3.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs font-medium text-blue-600">
                          {exp.duration}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-lg md:text-xl font-bold text-primary-text mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-accent-blue mb-3">
                        {exp.company}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-secondary-text leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-50 text-secondary-text border border-gray-100 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </FadeUp>
              </div>
            ))}
          </div>

          {/* Timeline end dot */}
          <motion.div
            className="absolute left-4 md:left-1/2 -translate-x-1/2 bottom-0"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <div className="w-3 h-3 rounded-full bg-gray-200 ring-4 ring-white" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
