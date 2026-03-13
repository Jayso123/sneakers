import { useState } from 'react';
import { Shield, Users, Package, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen pt-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-8">
        
        {/* Admin Sidebar */}
        <aside className="w-64 shrink-0 font-mono text-sm">
          <div className="flex items-center gap-2 mb-8 text-primary px-4 py-2 border border-primary/30 bg-primary/10 rounded-lg">
            <Shield className="w-4 h-4" /> <span>ADMINISTRATOR</span>
          </div>
          <nav className="flex flex-col gap-1">
            {['dashboard', 'users', 'inventory', 'analytics', 'settings'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-left px-4 py-3 rounded-lg capitalize transition-colors ${activeTab === tab ? 'bg-white/10 text-white font-bold' : 'text-muted hover:text-white hover:bg-white/5'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1">
          <h1 className="text-3xl font-display font-bold mb-8 capitalize">Admin {activeTab}</h1>
          
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-4">
                    <Users className="w-5 h-5 text-neon-blue" />
                    <span className="text-xs text-acid-green font-bold">+12%</span>
                  </div>
                  <div className="text-2xl font-mono font-bold mb-1">12,450</div>
                  <div className="text-muted text-xs uppercase tracking-wider">Total Users</div>
                </div>
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-4">
                    <Package className="w-5 h-5 text-primary" />
                    <span className="text-xs text-acid-green font-bold">+4%</span>
                  </div>
                  <div className="text-2xl font-mono font-bold mb-1">3,205</div>
                  <div className="text-muted text-xs uppercase tracking-wider">Sneakers in DB</div>
                </div>
                <div className="glass-card p-6 rounded-2xl border border-red-500/30 bg-red-500/5">
                  <div className="flex justify-between items-start mb-4">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <span className="text-xs text-red-500 font-bold">14</span>
                  </div>
                  <div className="text-2xl font-mono font-bold mb-1">Price Sync Errors</div>
                  <div className="text-muted text-xs uppercase tracking-wider">Requires Action</div>
                </div>
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-4">
                    <TrendingUp className="w-5 h-5 text-cyber-pink" />
                    <span className="text-xs text-acid-green font-bold">+28%</span>
                  </div>
                  <div className="text-2xl font-mono font-bold mb-1">45.2k</div>
                  <div className="text-muted text-xs uppercase tracking-wider">AI Queries Today</div>
                </div>
              </div>

              {/* Console / Logs Mock */}
              <div className="bg-[#0E0E1C] border border-white/5 rounded-2xl p-6 font-mono text-xs">
                <h3 className="text-white/50 mb-4 flex items-center justify-between">
                  <span>SYSTEM FEED</span> 
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-acid-green animate-pulse" /> LIVE</span>
                </h3>
                <div className="space-y-2 text-muted">
                  <p><span className="text-primary">[RECOM]</span> Model weights updated successfully. Acc: 0.94</p>
                  <p><span className="text-neon-blue">[SYNC]</span> Pulled 142 new price points from GOAT API.</p>
                  <p><span className="text-red-500">[WARN]</span> Rate limit approaching for StockX scraper (88%).</p>
                  <p><span className="text-white">[USER]</span> New registration: jay@example.com</p>
                  <p><span className="text-cyber-pink">[DATA]</span> Image processing queue empty (0 items).</p>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'dashboard' && (
            <div className="h-64 border-2 border-white/10 border-dashed rounded-2xl flex items-center justify-center text-muted">
              {activeTab} module inactive in demo mode.
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
