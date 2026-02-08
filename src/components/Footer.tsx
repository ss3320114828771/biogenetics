import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="glass mt-20 border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              BIO-GEN
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the global transition into the era of synthetic biology. 
              Engineering sustainable solutions for a better tomorrow.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold mb-6">Navigation</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-cyan-400 transition">Home</Link></li>
              <li><Link href="/intro" className="hover:text-cyan-400 transition">Introduction</Link></li>
              <li><Link href="/about" className="hover:text-cyan-400 transition">Our Research</Link></li>
              <li><Link href="/contact" className="hover:text-cyan-400 transition">Contact & Directions</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-white font-semibold mb-6">Resources</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-cyan-400 cursor-pointer transition">Biogenetic Ethics</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Case Studies</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Documentation</li>
              <li className="hover:text-cyan-400 cursor-pointer transition">Privacy Policy</li>
            </ul>
          </div>

          {/* Social Media Column - Multicolored Buttons */}
          <div>
            <h3 className="text-white font-semibold mb-6">Follow Our Progress</h3>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#FF0000]/20 border border-[#FF0000]/40 hover:bg-[#FF0000]/60 transition-all group" title="YouTube">
                <span className="text-xs font-bold">YT</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 hover:bg-[#25D366]/60 transition-all" title="WhatsApp">
                <span className="text-xs font-bold">WA</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1877F2]/20 border border-[#1877F2]/40 hover:bg-[#1877F2]/60 transition-all" title="Facebook">
                <span className="text-xs font-bold">FB</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 hover:bg-white hover:text-black transition-all" title="GitHub">
                <span className="text-xs font-bold">GH</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1DA1F2]/20 border border-[#1DA1F2]/40 hover:bg-[#1DA1F2]/60 transition-all" title="Twitter">
                <span className="text-xs font-bold">TW</span>
              </a>
            </div>
            <p className="mt-6 text-xs text-gray-500 italic">
              Join 50k+ bio-engineers in our community.
            </p>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2026 Biogenetic Engineering Lab. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span className="hover:text-white cursor-pointer transition">Security</span>
            <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}