import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { User, Settings, Heart, Bell, Fingerprint, Activity, LogOut, Sparkles, ChevronRight } from 'lucide-react';
import useAuthStore from '../store/authStore';
import SneakerCard from '../components/sneaker/SneakerCard';
import { toast } from 'sonner';
import { sneakers, getSneakerById } from '../data/sneakers';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [wishlist, setWishlist] = useState([]);
  const [styleDna, setStyleDna] = useState(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully.');
      navigate('/');
    } catch {
      toast.error('Failed to logout. Please try again.');
    }
  };

  useEffect(() => {
    // Pull real sneaker objects so image + name always match
    const wishlistIds = ['nike-dunk-low-panda', 'nike-af1-low-white'];
    setWishlist(wishlistIds.map(id => getSneakerById(id)).filter(Boolean));
    const storedDNA = localStorage.getItem('styleDna');
    if (storedDNA) {
      try { setStyleDna(JSON.parse(storedDNA)); } catch {}
    }
  }, []);

  // Compute matched sneakers based on Style DNA
  const matchedSneakers = useMemo(() => {
    if (!styleDna) return [];

    const purposeMap = {
      'Everyday Wear': 'Lifestyle',
      'Running & Training': 'Running',
      'Basketball & Hoops': 'Basketball',
      'Collecting & Flexing': 'Lifestyle',
    };
    const mappedPurpose = purposeMap[styleDna.purpose] || null;

    const scored = sneakers.map(s => {
      let score = 0;

      // Budget match
      const budget = styleDna.budget || 150000;
      if (s.price <= budget) score += 30;

      // Purpose match
      if (mappedPurpose && s.purpose === mappedPurpose) score += 35;

      // Segment/style match
      const styles = styleDna.styles || [];
      if (styles.includes('High-top') && s.segment === 'High-top') score += 15;
      if ((styles.includes('Low-top') || styles.includes('Sleek & Minimal')) && s.segment === 'Low-top') score += 15;
      if (styles.includes('Chunky/Dad Shoe') && s.brand === 'New Balance') score += 15;

      // Color match
      const colors = styleDna.colors || [];
      const colorMatch = colors.some(c => s.colors.some(sc => sc.toLowerCase() === c.toLowerCase()));
      if (colorMatch) score += 20;

      return { ...s, matchScore: Math.min(score, 99) };
    });

    return scored.filter(s => s.matchScore >= 30).sort((a, b) => b.matchScore - a.matchScore);
  }, [styleDna]);

  if (!user) {
    return <div className="min-h-screen pt-32 text-center bg-dark">Please log in.</div>;
  }

  const purposeLabel = styleDna?.purpose || null;
  const budgetINR = styleDna?.budget ? `₹${Number(styleDna.budget).toLocaleString('en-IN')}` : null;

  return (
    <div className="min-h-screen pt-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div className="flex items-center gap-6 mb-12">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-neon-blue p-1">
            <div className="w-full h-full bg-dark rounded-full flex items-center justify-center border-4 border-dark">
              <span className="text-3xl font-bold">{user.name ? user.name.charAt(0).toUpperCase() : <User size={28} />}</span>
            </div>
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl mb-1">{user.name || 'Sneakerhead'}</h1>
            <p className="text-muted text-sm">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar Nav */}
          <aside className="lg:w-64 shrink-0">
            <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto hide-scrollbar pb-2 lg:pb-0">
              {[
                { id: 'overview', icon: <User className="w-4 h-4" />, label: 'Profile Overview' },
                { id: 'style', icon: <Fingerprint className="w-4 h-4" />, label: 'Style DNA' },
                { id: 'wishlist', icon: <Heart className="w-4 h-4" />, label: 'Wishlist', badge: wishlist.length },
                { id: 'alerts', icon: <Bell className="w-4 h-4" />, label: 'Price Alerts' },
                { id: 'settings', icon: <Settings className="w-4 h-4" />, label: 'Settings' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm whitespace-nowrap ${activeTab === tab.id ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
                >
                  {tab.icon} {tab.label}
                  {tab.badge !== undefined && (
                    <span className="ml-auto bg-dark/50 px-2 rounded-full text-xs py-0.5">{tab.badge}</span>
                  )}
                </button>
              ))}
            </nav>

            <button 
              onClick={handleLogout}
              className="mt-12 w-full text-center px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <LogOut size={15} /> Log Out
            </button>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 bg-surface border border-white/5 rounded-3xl p-6 lg:p-10">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold mb-4 font-subheading">Activity Summary</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-card p-6 rounded-2xl flex flex-col">
                      <Heart className="w-6 h-6 text-cyber-pink mb-4" />
                      <span className="text-4xl font-mono font-bold">{wishlist.length}</span>
                      <span className="text-muted text-sm mt-1">Saved Items</span>
                    </div>
                    <div className="glass-card p-6 rounded-2xl flex flex-col">
                      <Bell className="w-6 h-6 text-neon-blue mb-4" />
                      <span className="text-4xl font-mono font-bold">3</span>
                      <span className="text-muted text-sm mt-1">Active Alerts</span>
                    </div>
                    <div className="glass-card p-6 rounded-2xl flex flex-col">
                      <Activity className="w-6 h-6 text-primary mb-4" />
                      <span className="text-4xl font-mono font-bold flex items-center gap-2">
                        {styleDna ? matchedSneakers.length : '—'}
                        {styleDna && <span className="text-lg text-primary">matches</span>}
                      </span>
                      <span className="text-muted text-sm mt-1">Style DNA Matches</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Style DNA Tab */}
            {activeTab === 'style' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold font-subheading flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" /> Your Style DNA Matches
                  </h2>
                  <Link to="/quiz" className="text-xs text-muted hover:text-white transition-colors flex items-center gap-1">
                    Retake Quiz <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>

                {!styleDna ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Fingerprint className="w-16 h-16 text-white/20 mb-4" />
                    <h3 className="text-lg font-bold mb-2">No Style DNA Found</h3>
                    <p className="text-muted text-sm mb-6 max-w-sm">Take the quiz to generate your Style DNA and unlock personalized sneaker recommendations.</p>
                    <Link to="/quiz" className="bg-primary hover:bg-neon-purple text-white px-8 py-3 rounded-full font-bold transition-colors">
                      Take the Quiz
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* DNA Summary Chips */}
                    <div className="flex flex-wrap gap-2 mb-8 p-4 bg-dark/50 rounded-2xl border border-white/5">
                      {purposeLabel && (
                        <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold">
                          {purposeLabel}
                        </span>
                      )}
                      {budgetINR && (
                        <span className="px-3 py-1 rounded-full bg-neon-blue/20 border border-neon-blue/30 text-neon-blue text-xs font-bold">
                          Budget up to {budgetINR}
                        </span>
                      )}
                      {(styleDna.styles || []).map(s => (
                        <span key={s} className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold">{s}</span>
                      ))}
                      {(styleDna.colors || []).map(c => (
                        <span key={c} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted text-xs font-medium">{c}</span>
                      ))}
                    </div>

                    {matchedSneakers.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {matchedSneakers.map(sneaker => (
                          <SneakerCard key={sneaker.id} sneaker={sneaker} matchScore={sneaker.matchScore} />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20">
                        <p className="text-muted mb-4">No matches in your budget and preference range.</p>
                        <Link to="/quiz" className="bg-primary px-6 py-2 rounded-full font-bold text-white">Retake Quiz</Link>
                      </div>
                    )}
                  </>
                )}
              </motion.div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-xl font-bold mb-6 font-subheading">Your Wishlist</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {wishlist.map(item => (
                    <SneakerCard key={item.id} sneaker={item} />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Alerts & Settings tabs — mocked */}
            {['alerts', 'settings'].includes(activeTab) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 text-center">
                <Settings className="w-12 h-12 text-white/20 mb-4" />
                <h2 className="text-xl font-bold mb-2 capitalize">{activeTab} Details</h2>
                <p className="text-muted">This section is under construction.</p>
              </motion.div>
            )}
            
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
