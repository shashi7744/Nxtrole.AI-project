import React from 'react';

export default function Hero() {
  return (
    <section className="relative px-40 py-40 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200 ">

     

      <div className="max-w-6xl mx-auto px-6 text-center">
    
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-white leading-tight">
          NxtRole.AI –{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Career Guidance
          </span>{' '}
          & Roadmap Generator 
        </h1>

       
        <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
          AI-powered platform that helps students and professionals find the right career path, discover job roles, and learn skills to grow.
        </p>

        
        <div className="mt-10">
          <a
            href="#explore"
            className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg hover:shadow-xl hover:scale-120 transition ">
            Explore Now
            
          </a>
        </div>
      </div> 
    </section>
  );
}