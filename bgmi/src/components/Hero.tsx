import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, Zap } from 'lucide-react';
import { cn } from '../utils/cn';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BGMI Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src="https://image2url.com/r2/default/images/1772564676746-6c92842b-22f2-430b-859e-1641c41ede91.webp"
          alt="BGMI Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-bg/50 to-cyber-bg z-20" />
      </div>

      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-blue/30 blur-[120px] rounded-full z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-purple/30 blur-[120px] rounded-full z-10 animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 relative z-30 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border-neon-blue/30 mb-6">
            <Zap className="w-4 h-4 text-neon-blue" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neon-blue/80">
              Nexus System Online v2.0
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
            <span className="block text-white drop-shadow-lg">THE ULTIMATE</span>
            <span className="block neon-text-blue drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]">SKIN NEXUS</span>
          </h1>

          <p className="max-w-2xl mx-auto text-white text-lg md:text-xl mb-10 leading-relaxed font-medium drop-shadow-md">
            Experience the most advanced BGMI skin claiming platform. 
            Unlock legendary Glacier skins, X-Suits, and Supercars for free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('skins')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-4 py-5 px-10 text-lg shadow-[0_0_30px_rgba(0,242,255,0.4)]"
            >
              EXPLORE SKINS
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
        >
          {[
            { label: 'Active Players', value: '1.2M+', color: 'text-neon-blue' },
            { label: 'Skins Claimed', value: '450K+', color: 'text-neon-purple' },
            { label: 'Daily Events', value: '120+', color: 'text-emerald-400' },
            { label: 'UC Distributed', value: '5M+', color: 'text-amber-400' },
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-white/10 hover:border-neon-blue/40 transition-all group hover:bg-white/5">
              <p className={cn("font-black text-2xl group-hover:scale-110 transition-transform", stat.color)}>{stat.value}</p>
              <p className="text-white/60 text-[10px] uppercase tracking-widest mt-1 font-bold">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
