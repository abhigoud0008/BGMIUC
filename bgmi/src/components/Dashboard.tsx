import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, Star, LogOut, Settings, History } from 'lucide-react';

export const Dashboard: React.FC<{ user: any; onLogout: () => void }> = ({ user, onLogout }) => {
  const stats = [
    { label: 'Skins Voted', value: '12', icon: Star, color: 'text-neon-blue' },
    { label: 'Nexus Level', value: '42', icon: Shield, color: 'text-neon-purple' },
    { label: 'UC Tracked', value: '12.5K', icon: History, color: 'text-white' },
  ];

  return (
    <section className="py-24 bg-cyber-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass p-8 rounded-[2.5rem] border-white/5 text-center">
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 rounded-full border-4 border-neon-blue/20 p-1">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                    <User className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 p-2 bg-cyber-bg rounded-full border border-white/10">
                  <Shield className="w-4 h-4 text-neon-blue" />
                </div>
              </div>
              
              <h3 className="text-2xl font-black tracking-tighter uppercase mb-2">
                {user.email.split('@')[0]}
              </h3>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-8">
                Nexus Elite Member
              </p>

              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-4 rounded-2xl glass border-white/5 hover:border-neon-blue/30 transition-all group">
                  <Settings className="w-5 h-5 text-white/40 group-hover:text-neon-blue" />
                  <span className="text-sm font-bold uppercase tracking-widest">Account Settings</span>
                </button>
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 p-4 rounded-2xl glass border-white/5 hover:border-red-500/30 transition-all group"
                >
                  <LogOut className="w-5 h-5 text-white/40 group-hover:text-red-500" />
                  <span className="text-sm font-bold uppercase tracking-widest">Logout System</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-6 rounded-3xl border-white/5"
                >
                  <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
                  <p className="text-3xl font-black tracking-tighter">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="glass p-8 rounded-[2.5rem] border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xl font-black tracking-tighter uppercase">Recent Activity</h4>
                <button className="text-[10px] font-bold uppercase tracking-widest text-neon-blue">View All</button>
              </div>

              <div className="space-y-4">
                {[
                  { action: 'Voted for M416 Glacier', time: '2 hours ago', type: 'vote' },
                  { action: 'Calculated 600 UC Package', time: '5 hours ago', type: 'calc' },
                  { action: 'Registered for Pharaoh Event', time: '1 day ago', type: 'event' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                        <History className="w-5 h-5 text-neon-blue" />
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-tight">{item.action}</p>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{item.time}</p>
                      </div>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-white/5 text-[8px] font-bold uppercase tracking-widest text-white/40">
                      {item.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
