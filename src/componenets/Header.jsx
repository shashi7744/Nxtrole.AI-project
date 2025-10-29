import React from 'react';

export default function Header() {
  return (
    <header className="w-full fixed top-0 z-40 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-6xl mx-auto px-4 py-1.5 flex items-center justify-between">
        
        <div className="flex items-center space-x-2">
          <img
            src="/nxtrole.png"
            alt="NxtRole.AI"
            className="w-12 h-12 object-contain"  
          />
         
        </div>

        <nav className=" items-center space-x-5 text-sm">
          
          
          <a href="#home" className="text-white hover:text-blue-100 transition font-bold text-slate-800">Home</a>
          <a href="#features" className="text-white hover:text-blue-100 transition font-bold text-slate-800">Features</a>
          <a href="#about" className="text-white hover:text-blue-100  font-bold text-slate-800">About</a>
          <a href="#contact" className="text-white hover:text-blue-100 transition font-bold text-slate-800">Contact</a>
        </nav>

        <div className="flex items-center">
          <a
            href="#get-started"
            className="px-4 py-1.5 bg-white text-blue-600 text-sm font-medium rounded-md hover:bg-blue-50 shadow-sm hover:scale-105 transition"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}