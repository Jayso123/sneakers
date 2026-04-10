import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Bell, Search, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockHistory = [
  { date: 'Jan', price: 14940 }, { date: 'Feb', price: 15355 }, { date: 'Mar', price: 17430 },
  { date: 'Apr', price: 17015 }, { date: 'May', price: 15770 }, { date: 'Jun', price: 19090 },
  { date: 'Jul', price: 20750 }, { date: 'Aug', price: 20335 }, { date: 'Sep', price: 23240 }
];

const trackedItems = [
  { id: 1, name: 'Jordan 4 Retro Bred Reimagined', retail: 17845, current: 23240, diff: '+30%', trend: 'up', imageUrl: '/images/sneakers/6.png' },
  { id: 2, name: 'SB Dunk Low Yuto Horigome', retail: 10790, current: 29050, diff: '+169%', trend: 'up', imageUrl: '/images/sneakers/7.png' },
  { id: 3, name: 'Yeezy Boost 350 V2 Carbon Beluga', retail: 19090, current: 15770, diff: '-17%', trend: 'down', imageUrl: '/images/sneakers/8.png' }
];

const PriceTracker = () => {
  const [selectedItem, setSelectedItem] = useState(trackedItems[0]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-xl">
          <p className="text-muted text-xs mb-1 mb-1 font-mono uppercase tracking-wider">{label}</p>
          <p className="text-neon-blue font-mono font-bold text-lg">₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h1 className="font-display font-bold text-3xl md:text-4xl mb-2 flex items-center gap-3">
              Market Intelligence <TrendingUp className="w-8 h-8 text-primary" />
            </h1>
            <p className="text-muted">Track real-time pricing trends and set alerts for drops.</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input 
              type="text" 
              placeholder="Search sneakers to track..."
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Area */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-6 lg:p-8 flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div className="flex gap-6 items-center">
                <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center p-2 hidden sm:flex border border-white/10 shadow-xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50" />
                  <img src={selectedItem.imageUrl} alt={selectedItem.name} className="w-full h-full object-contain filter drop-shadow-md z-10" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold mb-1">{selectedItem.name}</h2>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl md:text-4xl font-mono font-bold text-white">₹{selectedItem.current.toLocaleString('en-IN')}</span>
                    <span className={`flex items-center text-sm font-bold ${selectedItem.trend === 'up' ? 'text-red-500' : 'text-acid-green'}`}>
                      {selectedItem.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {selectedItem.diff} from retail
                    </span>
                  </div>
                </div>
              </div>
              <button className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors tooltip-trigger relative group">
                <Bell className="w-5 h-5 text-muted group-hover:text-neon-blue transition-colors" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-dark border border-white/10 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Set Alert</span>
              </button>
            </div>

            <div className="h-[250px] sm:h-[400px] w-full mt-auto">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockHistory} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} dy={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12, fontFamily: 'monospace'}} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val.toLocaleString('en-IN')}`} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '5 5' }} />
                  <Area type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" activeDot={{ r: 6, fill: '#3B82F6', stroke: '#0E0E1C', strokeWidth: 2 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 flex justify-between items-center pt-6 border-t border-white/5">
              <span className="text-muted text-sm">Retail: ₹{selectedItem.retail.toLocaleString('en-IN')}</span>
              <div className="flex gap-2">
                {['1M', '3M', '6M', '1Y', 'ALL'].map((tf, i) => (
                  <button key={tf} className={`px-3 py-1 rounded-md text-xs font-bold ${i === 2 ? 'bg-white/10 text-white' : 'text-muted hover:text-white'}`}>
                    {tf}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Watchlist Sidebar */}
          <div className="bg-surface border border-white/5 rounded-3xl p-6 relative overflow-hidden">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">Your Watchlist <span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs">3</span></h3>
            
            <div className="space-y-4">
              {trackedItems.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setSelectedItem(item)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex gap-4 items-center ${selectedItem.id === item.id ? 'bg-white/5 border-primary shadow-[0_0_15px_rgba(124,58,237,0.1)]' : 'bg-dark/50 border-white/5 hover:border-white/20'}`}
                >
                  <div className="w-16 h-16 shrink-0 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center p-1">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain filter drop-shadow-sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm mb-2 line-clamp-1 truncate">{item.name}</p>
                    <div className="flex justify-between items-end">
                      <span className="font-mono font-bold text-lg">₹{item.current.toLocaleString('en-IN')}</span>
                      <span className={`flex items-center text-xs font-bold ${item.trend === 'up' ? 'text-red-500' : 'text-acid-green'}`}>
                        {item.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {item.diff}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-3 border border-white/10 border-dashed rounded-xl text-muted hover:text-white hover:border-white/30 transition-colors text-sm font-medium flex justify-center items-center gap-2">
              + Add Sneaker
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PriceTracker;
