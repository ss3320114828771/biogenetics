"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Introduction', href: '/intro' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-[100] glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo Section */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
            B
          </div>
          <span className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            BIO-GEN
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-5 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
            >
              {link.name}
            </Link>
          ))}
          <button className="ml-4 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-full text-sm font-bold shadow-lg shadow-cyan-900/40 transition-all active:scale-95">
            Portal
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
        >
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <span className={`h-0.5 bg-current transition-all ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
            <span className={`h-0.5 bg-current transition-all ${isOpen ? 'opacity-0' : 'w-4'}`} />
            <span className={`h-0.5 bg-current transition-all ${isOpen ? 'w-6 -rotate-45 -translate-y-2.5' : 'w-5'}`} />
          </div>
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)} />

      {/* Mobile Sidebar Menu */}
      <aside className={`fixed top-0 right-0 h-screen w-[75%] glass border-l border-white/10 z-[101] p-8 transition-transform duration-500 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end mb-12">
          <button onClick={() => setIsOpen(false)} className="text-gray-400 text-sm uppercase tracking-widest">Close ×</button>
        </div>
        
        <div className="flex flex-col gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-gray-200 hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <hr className="border-white/10 my-4" />
          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-xs">YT</div>
             <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-xs">GH</div>
             <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-xs">TW</div>
          </div>
        </div>
      </aside>
    </nav>
  );
}