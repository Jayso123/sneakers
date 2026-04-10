import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Heart, LogOut, User, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../../store/authStore';
import { toast } from 'sonner';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = location.pathname === '/';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    try {
      await logout();
      toast.success('Logged out successfully.');
      navigate('/');
    } catch {
      toast.error('Failed to logout. Please try again.');
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isHome ? 'bg-transparent backdrop-blur-sm' : 'bg-surface/90 backdrop-blur-md border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-neon-blue flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] group-hover:shadow-[0_0_25px_rgba(124,58,237,0.8)] transition-all">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">Sneak<span className="text-primary">AI</span></span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link to="/discover" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Discover</Link>
            <Link to="/recommendations" className="text-sm font-medium text-white/80 hover:text-white transition-colors">AI Picks</Link>
            <Link to="/prices" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Price Tracker</Link>
            <Link to="/quiz" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Style DNA</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className={`flex items-center transition-all overflow-hidden bg-white/5 rounded-full ${isSearchOpen ? 'w-48 px-3 py-1.5 border border-white/10' : 'w-9 h-9 border border-transparent'}`}>
              <button 
                onClick={() => {
                  if (isSearchOpen && searchQuery) {
                     navigate(`/discover?q=${encodeURIComponent(searchQuery)}`);
                     setIsSearchOpen(false);
                  } else {
                     setIsSearchOpen(!isSearchOpen);
                     if (!isSearchOpen) setTimeout(() => searchInputRef.current?.focus(), 100);
                  }
                }}
                className={`flex-shrink-0 flex items-center justify-center text-white/80 hover:text-white transition-colors ${!isSearchOpen ? 'w-full h-full hover:bg-white/5 rounded-full' : 'mr-2'}`}
              >
                <Search className="w-5 h-5" />
              </button>
              {isSearchOpen && (
                <input 
                  type="text" 
                  ref={searchInputRef}
                  placeholder="Search..." 
                  className="bg-transparent border-none outline-none text-white text-sm w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery) {
                      navigate(`/discover?q=${encodeURIComponent(searchQuery)}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  onBlur={() => {
                    if (!searchQuery) setIsSearchOpen(false);
                  }}
                />
              )}
            </div>
            <Link to={user ? '/dashboard' : '/login'} className="p-2 text-white/80 hover:text-white transition-colors hover:bg-white/5 rounded-full relative">
              <Heart className="w-5 h-5" />
            </Link>

            {user ? (
              /* User dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 p-1 pl-3 pr-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-neon-blue flex items-center justify-center text-xs font-bold text-white">
                    {user.name ? user.name.charAt(0).toUpperCase() : <User size={12} />}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">
                    {user.name ? user.name.split(' ')[0] : 'Account'}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-white/50 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 bg-surface/95 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-white/5">
                        <p className="text-xs text-muted">Signed in as</p>
                        <p className="text-sm font-medium text-white truncate">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link
                          to="/dashboard"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <User size={15} />
                          Dashboard
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut size={15} />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-all"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-white/80 hover:text-white transition-colors hover:bg-white/5 rounded-full"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-between items-center h-20 px-4 sm:px-6">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-neon-blue flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-bold text-2xl text-white">Sneak<span className="text-primary">AI</span></span>
              </Link>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white bg-white/5 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 p-8">
              <Link to="/discover" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-primary transition-colors">Discover</Link>
              <Link to="/recommendations" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-primary transition-colors">AI Picks</Link>
              <Link to="/prices" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-primary transition-colors">Price Tracker</Link>
              <Link to="/quiz" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-primary transition-colors">Style DNA</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
