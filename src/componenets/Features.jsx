import React from 'react';


const features = [
  {
    title: 'Career Recommendations',
    desc: 'AI suggests job roles based on your background, interests and market demand.'
  },
  {
    title: 'Course Recommendations',
    desc: 'Curated courses and micro-credentials mapped to the skills employers want.'
  },
  {
    title: 'Skill Gap Analysis',
    desc: 'Identify gaps between your current skills and target roles with clear next steps.'
  },
  {
    title: 'Personalized Roadmap',
    desc: 'Step-by-step learning roadmap and milestones to reach your chosen role.'
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Features</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl">Everything you need to plan and accelerate your career growth.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="h-12 w-12 rounded-md bg-nxtBlue-100 flex items-center justify-center mb-3">
                <span className="font-bold text-nxtBlue-700">#{i+1}</span>
              </div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
