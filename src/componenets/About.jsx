import React from 'react';

export default function About() {
  return (
    <section id="about" className="px-30 py-30">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Our Vision</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            At NxtRole.AI we envision a world where every student and professional can access personalized,
            AI-driven guidance to build meaningful careers. We connect data, learning pathways, and market insights
            into actionable roadmaps.
          </p>
        </div>

        <div className="md:w-1/2">
          <div className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-tr from-blue-300 to-blue-500 p-6 text-white">
            <h3 className="font-semibold text-lg">Why it matters</h3>
            <p className="mt-2 text-sm opacity-90">
              Career clarity accelerates learning, saves time, and improves job outcomes — we help you go from confusion to clarity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
