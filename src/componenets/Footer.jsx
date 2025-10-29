import React from 'react';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-8 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600 dark:text-slate-300">© 2025 NxtRole.AI</div>
        <div className="flex gap-4">
          <a className="p-2 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"><FaTwitter /></a>
          <a className="p-2 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"><FaLinkedin /></a>
          <a className="p-2 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"><FaGithub /></a>
        </div>
      </div>
    </footer>
  );
}
