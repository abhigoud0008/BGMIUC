import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GlacierShowcase } from './components/GlacierShowcase';
import { XSuitCards } from './components/XSuitCards';
import { UCCalculator } from './components/UCCalculator';
import { EventCountdown } from './components/EventCountdown';
import { SkinVoting } from './components/SkinVoting';
import { Dashboard } from './components/Dashboard';
import { AuthModal } from './components/AuthModal';
import { ClaimSystem } from './components/ClaimSystem';
import { VehicleShowcase } from './components/VehicleShowcase';
import { Footer } from './components/Footer';
import { supabase } from './lib/supabase';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedSkin, setSelectedSkin] = useState('');
  const [view, setView] = useState<'home' | 'dashboard'>('home');

  useEffect(() => {
    // Check for existing session
    if (supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setUser(session?.user ?? null);
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  const handleClaim = (skinName: string) => {
    setSelectedSkin(skinName);
    setIsClaimModalOpen(true);
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
      setUser(null);
      setView('home');
    }
  };

  return (
    <div className="min-h-screen bg-cyber-bg selection:bg-neon-blue/30 selection:text-black">
      <LoadingScreen />
      
      <Navbar 
        user={user} 
        onAuthClick={() => setIsAuthModalOpen(true)} 
      />

      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Hero />
            <GlacierShowcase onClaim={handleClaim} />
            <XSuitCards onClaim={handleClaim} />
            <VehicleShowcase onClaim={handleClaim} />
            <UCCalculator onPurchase={handleClaim} />
            <EventCountdown onRegister={() => handleClaim('Event Registration')} />
            
            {user && (
              <div className="fixed bottom-8 right-8 z-40">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setView('dashboard')}
                  className="w-16 h-16 rounded-2xl bg-neon-blue text-black shadow-[0_0_20px_rgba(0,242,255,0.5)] flex items-center justify-center group"
                >
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                      <span className="text-xs font-black">D</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-neon-purple rounded-full border-2 border-neon-blue animate-pulse" />
                  </div>
                </motion.button>
              </div>
            )}
          </motion.main>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <div className="pt-20">
              <div className="max-w-7xl mx-auto px-6">
                <button 
                  onClick={() => setView('home')}
                  className="text-[10px] font-bold uppercase tracking-[0.3em] text-neon-blue hover:underline mb-8 flex items-center gap-2"
                >
                  ← Back to Nexus Home
                </button>
              </div>
              <Dashboard user={user} onLogout={handleLogout} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={(newUser) => setUser(newUser)}
      />

      <ClaimSystem 
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
        skinName={selectedSkin}
      />
    </div>
  );
}
