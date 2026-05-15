"use client";

import { motion } from "framer-motion";
import { personalInfo, stats } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import { FadeLeft, FadeRight, StaggerContainer, StaggerItem } from "./ui/MotionWrapper";

export default function About() {
  return (
    <section id="about" className="section-padding bg-secondary-bg relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading title="About Me" subtitle="Get to know me" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Profile Card */}
          <FadeLeft>
            <div className="relative flex justify-center">
              {/* Glow effect behind card */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-400/10 blur-3xl" />
              </div>

              <motion.div
                className="relative"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Glassmorphism card */}
                <div className="relative w-72 sm:w-80 rounded-3xl overflow-hidden glass-card p-1">
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-400/20" />

                  <div className="relative rounded-[22px] bg-white/90 backdrop-blur-sm p-8 flex flex-col items-center">
                    {/* Avatar */}
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-5xl font-bold shadow-xl shadow-blue-500/20 mb-6">
                      {personalInfo.name.charAt(0)}
                    </div>

                    <h3 className="text-xl font-bold text-primary-text">
                      {personalInfo.name}
                    </h3>
                    <p className="text-sm text-secondary-text mt-1">
                      Full Stack Developer & DevOps Engineer
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 mt-4 text-sm text-secondary-text">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{personalInfo.location}</span>
                    </div>

                    {/* Quick stats */}
                    <div className="w-full mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-lg font-bold gradient-text">3+</p>
                        <p className="text-xs text-secondary-text">Years Exp.</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold gradient-text">25+</p>
                        <p className="text-xs text-secondary-text">Projects</p>
                      </div>
                    </div>

                    {/* Download Resume */}
                    <a
                      href={personalInfo.resumeUrl}
                      className="mt-6 w-full py-2.5 px-4 text-sm font-medium text-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                      Download Resume
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </FadeLeft>

          {/* Right - About Content */}
          <FadeRight>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary-text mb-4">
                  Passionate about building{" "}
                  <span className="gradient-text">scalable solutions</span>
                </h3>
                <p className="text-secondary-text leading-relaxed text-base md:text-lg">
                  {personalInfo.about}
                </p>
              </div>

              <p className="text-secondary-text leading-relaxed">
                I believe in continuous learning and staying at the forefront of technology.
                Whether it&apos;s architecting cloud infrastructure, building responsive web apps,
                or automating deployment pipelines, I bring the same level of dedication
                and attention to detail to every project.
              </p>

              {/* Highlights */}
              <div className="space-y-3 pt-2">
                {[
                  "Building production-grade applications with modern frameworks",
                  "Designing and implementing CI/CD pipelines for seamless delivery",
                  "Cloud infrastructure management with AWS and Terraform",
                  "Mentoring teams and promoting DevOps best practices",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex-shrink-0" />
                    <span className="text-sm text-secondary-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeRight>
        </div>

        {/* Stats Cards */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-24">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <motion.div
                className="relative group p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm text-center"
                whileHover={{
                  y: -5,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)",
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <p className="text-3xl md:text-4xl font-bold gradient-text">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-secondary-text font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
