import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Snowflake, ExternalLink, Info } from 'lucide-react';

const GlacierCard = ({ title, level, image, onClaim }: { title: string; level: string; image: string; onClaim: () => void }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-[450px] w-full rounded-3xl bg-gradient-to-br from-neon-blue/20 to-transparent p-1 glass border-white/10 group cursor-pointer"
    >
      <div
        style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
        className="absolute inset-4 grid place-content-center rounded-2xl bg-cyber-bg shadow-2xl overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-blue via-transparent to-transparent" />
        
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 mb-2">
            <Snowflake className="w-4 h-4 text-neon-blue animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-neon-blue">Glacier Series</span>
          </div>
          <h3 className="text-2xl font-black tracking-tighter text-white uppercase">{title}</h3>
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest mt-1 mb-4">Level {level} Maxed</p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onClaim();
            }}
            className="w-full py-3 bg-neon-blue text-black font-black text-[10px] tracking-[0.3em] uppercase rounded-xl shadow-[0_0_15px_rgba(0,242,255,0.4)]"
          >
            GET IT FREE
          </motion.button>
        </div>

        <div className="absolute top-6 right-6 flex gap-2">
          <button className="p-2 rounded-full glass hover:bg-neon-blue/20 transition-colors">
            <Info className="w-4 h-4 text-white/70" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const GlacierShowcase: React.FC<{ onClaim: (name: string) => void }> = ({ onClaim }) => {
  const skins = [
    { title: 'M416 Glacier', level: '7', image: 'https://image2url.com/r2/default/images/1772564219879-ea3ff51d-044c-4789-b66d-cfd39c3a2423.webp' },
    { title: 'AKM Glacier', level: '7', image: 'https://image2url.com/r2/default/images/1772564293274-b2031f7d-8a2c-4140-9f08-392eb9a6f2d7.webp' },
    { title: 'UMP45 Glacier', level: '5', image: 'https://image2url.com/r2/default/images/1772564409276-46db07ef-c62b-446f-ae10-54cb9dc07cc4.webp' },
  ];

  return (
    <section id="skins" className="py-24 bg-cyber-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="h-[1px] w-12 bg-neon-blue" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-neon-blue">Legendary Collection</span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none uppercase">
              THE <span className="neon-text-blue">GLACIER</span> <br /> LEGACY
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skins.map((skin, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlacierCard {...skin} onClaim={() => onClaim(skin.title)} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
