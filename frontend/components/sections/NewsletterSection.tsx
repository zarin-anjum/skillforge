'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("You're subscribed! Check your inbox.");
    setEmail('');
  };
  return (
    <section className="py-20">
      <div className="container-wide">
        <div className="rounded-2xl gradient-primary p-10 md:p-16 flex flex-col items-center text-center gap-6">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
            <Mail className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white">Stay ahead of the curve</h2>
          <p className="text-white/80 max-w-md">Get weekly curated learning resources, course discounts, and career tips delivered to your inbox.</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required
              className="flex-1 px-4 py-3 rounded-lg text-sm bg-white text-slate-900 placeholder:text-slate-400 outline-none" />
            <button type="submit" className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-lg transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
