import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Coins, TrendingUp, ShieldCheck } from 'lucide-react';
import { cn } from '../utils/cn';

export const UCCalculator: React.FC<{ onPurchase: (name: string) => void }> = ({ onPurchase }) => {
  const [ucAmount, setUcAmount] = useState<number>(60);

  const packages = [
    { amount: 60, bonus: 0 },
    { amount: 300, bonus: 25 },
    { amount: 600, bonus: 60 },
    { amount: 1500, bonus: 300 },
    { amount: 3000, bonus: 850 },
    { amount: 6000, bonus: 2100 },
  ];

  const totalUc = ucAmount + (packages.find(p => p.amount === ucAmount)?.bonus || 0);

  return (
    <section id="calc" className="py-24 bg-cyber-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-neon-blue" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-neon-blue">Utility Tool</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none mb-6">
              UC PACKAGE <br /><span className="neon-text-blue">GENERATOR</span>
            </h2>
            <p className="text-white/60 mb-8 max-w-md">
              Select your desired UC package and proceed to our secure verification system. 
              Get the best value for your futuristic upgrades.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass p-4 rounded-xl border-white/5">
                <ShieldCheck className="w-6 h-6 text-neon-blue mb-2" />
                <h4 className="font-bold text-sm uppercase">Secure Verification</h4>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Official Nexus API</p>
              </div>
              <div className="glass p-4 rounded-xl border-white/5">
                <TrendingUp className="w-6 h-6 text-neon-purple mb-2" />
                <h4 className="font-bold text-sm uppercase">Bonus Included</h4>
                <p className="text-[10px] text-white/40 uppercase tracking-widest">Max value detection</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-[2.5rem] border-neon-blue/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Coins className="w-32 h-32 text-neon-blue" />
            </div>

            <div className="relative z-10">
              <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 mb-4">
                Select UC Package
              </label>
              
              <div className="grid grid-cols-3 gap-3 mb-8">
                {packages.map((pkg) => (
                  <button
                    key={pkg.amount}
                    onClick={() => setUcAmount(pkg.amount)}
                    className={cn(
                       "p-3 rounded-xl border transition-all flex flex-col items-center justify-center gap-1",
                       ucAmount === pkg.amount 
                        ? "bg-neon-blue/20 border-neon-blue shadow-[0_0_15px_rgba(0,242,255,0.3)]" 
                        : "glass border-white/10 hover:border-white/20"
                    )}
                  >
                    <span className="text-sm font-black">{pkg.amount}</span>
                    {pkg.bonus > 0 && (
                      <span className="text-[8px] font-bold text-neon-blue">+{pkg.bonus}</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Total UC to be Received</p>
                    <p className="text-4xl font-black neon-text-blue">
                      {totalUc} UC
                    </p>
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onPurchase(`${totalUc} UC Package`)}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-4"
                >
                  <Coins className="w-5 h-5" />
                  GET IT FREE UC
                </motion.button>
                
                <p className="text-center text-[8px] text-white/20 uppercase tracking-[0.3em]">
                  * Verification required to process the transaction
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
