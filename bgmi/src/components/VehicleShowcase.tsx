import React from 'react';
import { motion } from 'motion/react';
import { Car, Zap, ShieldCheck } from 'lucide-react';

interface VehicleCardProps {
  name: string;
  type: string;
  image: string;
  onClaim: () => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ name, type, image, onClaim }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative aspect-video rounded-[2rem] overflow-hidden glass border-white/5 group"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      
      <div className="absolute top-6 left-6">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10">
          <Car className="w-3 h-3 text-neon-blue" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">{type}</span>
        </div>
      </div>

      <div className="absolute bottom-6 left-8 right-8 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-black tracking-tighter uppercase">{name}</h3>
          <p className="text-neon-blue/60 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">
            Limited Edition
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClaim}
          className="px-6 py-3 bg-neon-blue text-black font-black text-[10px] tracking-[0.2em] uppercase rounded-xl shadow-[0_0_15px_rgba(0,242,255,0.4)]"
        >
          GET IT FREE
        </motion.button>
      </div>
    </motion.div>
  );
};

export const VehicleShowcase: React.FC<{ onClaim: (name: string) => void }> = ({ onClaim }) => {
  const vehicles = [
    { name: 'Lamborghini Terzo', type: 'Supercar', image: 'https://image2url.com/r2/default/images/1772560315736-6c37ee01-6ef6-40fb-a68e-7a5cf9a98673.webp' },
    { name: 'Koenigsegg Jesko', type: 'Hypercar', image: 'https://image2url.com/r2/default/images/1772560174284-b3a7ca80-2127-404d-92f8-e05b01a2ff2b.webp' },
  ];

  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-black tracking-tighter uppercase">VEHICLE SKINS</h2>
          <div className="h-[2px] flex-1 bg-gradient-to-r from-neon-blue/40 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {vehicles.map((v, i) => (
            <VehicleCard 
              key={i} 
              name={v.name}
              type={v.type}
              image={v.image}
              onClaim={() => onClaim(v.name)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
