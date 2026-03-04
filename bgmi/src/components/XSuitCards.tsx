import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShieldAlert, Zap } from 'lucide-react';

interface XSuitCardProps {
  name: string;
  type: string;
  color: string;
  image: string;
  delay: number;
}

const XSuitCard: React.FC<XSuitCardProps & { onClaim: () => void }> = ({ name, type, color, image, delay, onClaim }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="relative group h-[550px] w-full rounded-[2rem] overflow-hidden"
    >
      {/* Animated Glowing Border */}
      <div 
        className="absolute inset-0 p-[2px] rounded-[2rem] overflow-hidden"
        style={{ background: `linear-gradient(45deg, transparent, ${color}, transparent)` }}
      >
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
      </div>

      <div className="absolute inset-[2px] rounded-[2rem] bg-cyber-bg overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
          style={{ backgroundColor: color }}
        />

        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10">
            <Sparkles className="w-3 h-3" style={{ color }} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{type}</span>
          </div>
        </div>

        <div className="absolute bottom-8 left-8 right-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="flex flex-col gap-1"
          >
            <h3 className="text-3xl font-black tracking-tighter uppercase leading-none" style={{ color }}>{name}</h3>
            <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
              <Zap className="w-3 h-3" /> 7-Star Ultimate Form
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClaim}
            className="mt-6 w-full py-4 bg-white text-black font-black text-[10px] tracking-[0.3em] uppercase rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            GET IT FREE
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export const XSuitCards: React.FC<{ onClaim: (name: string) => void }> = ({ onClaim }) => {
  const suits = [
    { name: 'XSUIT', type: 'Abyssal Queen', color: '#00f2ff', image: 'https://image2url.com/r2/default/images/1772560508238-9230b5f8-79cf-455d-9f1c-e82fc676c21c.webp', delay: 0.1 },
    { name: 'XSUIT', type: 'Shadow Stalker', color: '#bc13fe', image: 'https://image2url.com/r2/default/images/1772560569485-5bb54678-ed52-4a68-89bc-18c643a74b16.webp', delay: 0.2 },
    { name: 'XSUIT', type: 'Stellar Guardian', color: '#ffcc00', image: 'https://image2url.com/r2/default/images/1772560592070-a487eb90-1e62-479c-9479-920cd9413796.webp', delay: 0.3 },
  ];

  return (
    <section id="xsuits" className="py-24 bg-cyber-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full glass border-neon-purple/30 mb-4"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-neon-purple">Ultimate Tier</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
            X-SUIT <span className="neon-text-purple">COLLECTION</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {suits.map((suit, i) => (
            <XSuitCard 
              key={i} 
              name={suit.name}
              type={suit.type}
              color={suit.color}
              image={suit.image}
              delay={suit.delay}
              onClaim={() => onClaim(`${suit.name} ${suit.type}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
