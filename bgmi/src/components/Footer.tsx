import React from 'react';
import { Shield, Github, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 bg-cyber-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-neon-blue" />
              <span className="text-2xl font-black tracking-tighter neon-text-blue">BGMI NEXUS</span>
            </div>
            <p className="text-white/40 max-w-sm mb-8 text-sm leading-relaxed">
              The ultimate destination for BGMI enthusiasts. Track skins, calculate UC, 
              and join the most futuristic gaming community in the battleground.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Instagram, Youtube, Github].map((Icon, i) => (
                <a key={i} href="#" className="p-3 rounded-xl glass border-white/5 hover:border-neon-blue/30 hover:text-neon-blue transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black tracking-widest uppercase mb-6">Nexus Links</h4>
            <ul className="space-y-4">
              {['Skin Showcase', 'X-Suit Gallery', 'UC Calculator', 'Event Timer', 'Community Voting'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-neon-blue transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black tracking-widest uppercase mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-neon-blue transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
            © 2026 BGMI NEXUS SYSTEM. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
            DESIGNED FOR THE FUTURE BATTLEGROUND
          </p>
        </div>
      </div>
    </footer>
  );
};
