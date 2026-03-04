import React from 'react';
import Countdown, { CountdownRenderProps } from 'react-countdown';
import { motion } from 'motion/react';
import { Timer, Zap, Trophy } from 'lucide-react';

const CountdownBox = ({ value, label }: { value: number | string; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative">
      <div className="w-16 h-20 md:w-24 md:h-32 glass rounded-2xl border-white/10 flex items-center justify-center overflow-hidden">
        <motion.span
          key={value}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl md:text-5xl font-black neon-text-blue"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
        <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/5 to-transparent" />
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-neon-blue blur-[4px]" />
    </div>
    <span className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{label}</span>
  </div>
);

const renderer = ({ hours, minutes, seconds, completed }: CountdownRenderProps) => {
  if (completed) {
    return <span className="text-2xl font-bold neon-text-purple uppercase tracking-widest">Event Live Now!</span>;
  }

  return (
    <div className="flex items-center gap-4 md:gap-8">
      <CountdownBox value={hours} label="Hours" />
      <div className="text-2xl md:text-4xl font-black text-white/20 mb-8">:</div>
      <CountdownBox value={minutes} label="Minutes" />
      <div className="text-2xl md:text-4xl font-black text-white/20 mb-8">:</div>
      <CountdownBox value={seconds} label="Seconds" />
    </div>
  );
};

export const EventCountdown: React.FC<{ onRegister: () => void }> = ({ onRegister }) => {
  // Set target to 24 hours from now
  const targetDate = React.useMemo(() => Date.now() + 24 * 60 * 60 * 1000, []);

  return (
    <section id="events" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-blue/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="glass p-8 md:p-16 rounded-[3rem] border-white/5 flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30 mb-8"
          >
            <Trophy className="w-4 h-4 text-neon-purple" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-neon-purple">Limited Time Event</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
            PHARAOH'S <span className="neon-text-blue">REBIRTH</span>
          </h2>
          <p className="text-white/50 mb-12 max-w-lg mx-auto text-sm md:text-base">
            The ancient sands are shifting. Prepare for the ultimate X-Suit evolution event. 
            Exclusive rewards await the worthy.
          </p>

          <div className="mb-12">
            <Countdown date={targetDate} renderer={renderer} />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRegister}
              className="btn-primary flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              REGISTER NOW
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl glass border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
            >
              VIEW REWARDS
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
