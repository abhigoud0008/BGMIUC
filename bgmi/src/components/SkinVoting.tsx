import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThumbsUp, TrendingUp, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { cn } from '../utils/cn';
import confetti from 'canvas-confetti';

interface Skin {
  id: string;
  name: string;
  image: string;
  votes: number;
}

export const SkinVoting: React.FC<{ user: any; onAuthRequired: () => void }> = ({ user, onAuthRequired }) => {
  const [skins, setSkins] = useState<Skin[]>([
    { id: '1', name: 'M416 Glacier', image: 'https://picsum.photos/seed/m416v/400/400', votes: 1240 },
    { id: '2', name: 'Pharaoh X-Suit', image: 'https://picsum.photos/seed/pharaohv/400/400', votes: 980 },
    { id: '3', name: 'Blood Raven', image: 'https://picsum.photos/seed/ravenv/400/400', votes: 850 },
    { id: '4', name: 'Poseidon X-Suit', image: 'https://picsum.photos/seed/poseidonv/400/400', votes: 720 },
  ]);
  const [votedId, setVotedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Fetch real votes from Supabase if available
    const fetchVotes = async () => {
      if (!supabase) return;
      const { data, error } = await supabase.from('skins').select('*').order('votes', { ascending: false });
      if (data && !error) setSkins(data);
    };
    fetchVotes();
  }, []);

  const handleVote = async (skinId: string) => {
    if (!user) {
      onAuthRequired();
      return;
    }

    if (votedId) return;

    setIsLoading(true);
    try {
      // Simulate Supabase call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Real Supabase call would be:
      // const { error } = await supabase.from('votes').insert({ user_id: user.id, skin_id: skinId });
      // if (error) throw error;

      setSkins(prev => prev.map(s => s.id === skinId ? { ...s, votes: s.votes + 1 } : s));
      setVotedId(skinId);
      
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f2ff', '#bc13fe', '#ffffff']
      });
    } catch (err) {
      console.error('Voting failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="voting" className="py-24 bg-cyber-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass border-neon-blue/30 mb-4">
            <TrendingUp className="w-4 h-4 text-neon-blue" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-neon-blue">Community Choice</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
            VOTE FOR YOUR <span className="neon-text-blue">FAVORITE</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto">
            Help us decide the next featured skin in the Nexus Showcase. 
            One vote per user. Choose wisely.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skins.map((skin) => (
            <motion.div
              key={skin.id}
              whileHover={{ y: -5 }}
              className={cn(
                "glass p-4 rounded-3xl border-white/5 transition-all group",
                votedId === skin.id && "border-neon-blue/50 bg-neon-blue/5 shadow-[0_0_20px_rgba(0,242,255,0.1)]"
              )}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                <img 
                  src={skin.image} 
                  alt={skin.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3 text-neon-blue" />
                  <span className="text-xs font-bold text-white">{skin.votes.toLocaleString()}</span>
                </div>
              </div>

              <h4 className="font-bold text-sm uppercase tracking-tight mb-4">{skin.name}</h4>

              <button
                onClick={() => handleVote(skin.id)}
                disabled={isLoading || votedId !== null}
                className={cn(
                  "w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2",
                  votedId === skin.id 
                    ? "bg-neon-blue text-black" 
                    : "glass border-white/10 hover:border-neon-blue/30 text-white/60 hover:text-neon-blue"
                )}
              >
                {isLoading && <Loader2 className="w-3 h-3 animate-spin" />}
                {votedId === skin.id ? (
                  <>
                    <CheckCircle2 className="w-3 h-3" />
                    VOTED
                  </>
                ) : (
                  'CAST VOTE'
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
