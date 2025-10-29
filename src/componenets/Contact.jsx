import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({name:'', email:'', message:''});
  const onChange = e => setForm({...form, [e.target.name]: e.target.value});
  const onSubmit = e => {
    e.preventDefault();
   
    alert(`Thanks ${form.name || 'there'} — message recorded.`);
    setForm({name:'', email:'', message:''});
  };

  return (
    <section id="contact" className="py-16 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Send us a message and we’ll get back soon.</p>

        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={onChange}
            className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent"
            placeholder="Your name" required />
          <input name="email" value={form.email} onChange={onChange}
            type="email"
            className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent"
            placeholder="Your email" required />
          <textarea name="message" value={form.message} onChange={onChange}
            className="md:col-span-2 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent"
            placeholder="Your message" rows="5" required />
          <div className="md:col-span-2 flex md:justify-start">
            <button
            type="submit"
            className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md hover:shadow-lg hover:scale-105 transition"
            >
             Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
