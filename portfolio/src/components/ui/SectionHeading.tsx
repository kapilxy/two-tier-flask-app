"use client";

import { FadeUp } from "./MotionWrapper";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <FadeUp className={`mb-16 md:mb-20 ${centered ? "text-center" : ""}`}>
      <p className="text-sm font-semibold uppercase tracking-wider text-accent-blue mb-3">
        {subtitle}
      </p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text">
        {title}
      </h2>
      <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
    </FadeUp>
  );
}
