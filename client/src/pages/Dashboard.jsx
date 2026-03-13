import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Settings, Heart, Bell, Fingerprint, Activity, LogOut } from 'lucide-react';
import useAuthStore from '../store/authStore';
import SneakerCard from '../components/sneaker/SneakerCard';
import { toast } from 'sonner';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [wishlist, setWishlist] = useState([]);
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
    // Fetch user wishlist mock
    const fetchWishlist = async () => {
      // const res = await api.get('/wishlist');
      setWishlist([
        { id: 1, name: 'Air Max Pulse', brand: 'Nike', price: 150, imageUrl: '/images/sneakers/1.png' },
        { id: 2, name: 'UltraBoost Light', brand: 'Adidas', price: 190, imageUrl: '/images/sneakers/2.png' }
      ]);
    };
    fetchWishlist();
  }, []);

  if (!user) {
    return <div className="min-h-screen pt-32 text-center bg-dark">Please log in.</div>;
  }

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
            <nav className="flex flex-col gap-2">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'overview' ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
              >
                <User className="w-4 h-4" /> Profile Overview
              </button>
              <button 
                onClick={() => setActiveTab('style')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'style' ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
              >
                <Fingerprint className="w-4 h-4" /> Style DNA
              </button>
              <button 
                onClick={() => setActiveTab('wishlist')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'wishlist' ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
              >
                <Heart className="w-4 h-4" /> Wishlist <span className="ml-auto bg-dark/50 px-2 rounded-full text-xs py-0.5">{wishlist.length}</span>
              </button>
              <button 
                onClick={() => setActiveTab('alerts')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'alerts' ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
              >
                <Bell className="w-4 h-4" /> Price Alerts
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${activeTab === 'settings' ? 'bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' : 'bg-white/5 text-muted hover:bg-white/10 hover:text-white'}`}
              >
                <Settings className="w-4 h-4" /> Settings
              </button>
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
                      <span className="text-4xl font-mono font-bold flex items-center gap-2">92<span className="text-lg text-primary">%</span></span>
                      <span className="text-muted text-sm mt-1">Style DNA Match Rate</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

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

            {/* Other tabs intentionally mocked for brevity */}
            {['style', 'alerts', 'settings'].includes(activeTab) && (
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
