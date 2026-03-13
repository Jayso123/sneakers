import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="font-display font-bold text-2xl tracking-tight text-white">Sneak<span className="text-primary">AI</span></span>
            </Link>
            <p className="text-muted text-sm mb-6">
              AI-powered sneaker discovery tailored to your personal style and sneaker culture.
            </p>
          </div>
          
          <div>
            <h4 className="font-subheading font-bold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link to="/discover" className="hover:text-primary transition-colors">Discover Sneakers</Link></li>
              <li><Link to="/recommendations" className="hover:text-primary transition-colors">AI Recommendations</Link></li>
              <li><Link to="/prices" className="hover:text-primary transition-colors">Compare Prices</Link></li>
              <li><Link to="/quiz" className="hover:text-primary transition-colors">Style DNA Test</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-subheading font-bold text-white mb-4">Account</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">My Profile</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Wishlists</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Price Alerts</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Settings</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-subheading font-bold text-white mb-4">Stay Updated</h4>
            <p className="text-sm text-muted mb-4">Get AI insights and drops before they happen.</p>
            <form className="flex group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-dark border border-white/10 rounded-l-md px-4 py-2 w-full text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button 
                type="button" 
                className="bg-primary hover:bg-neon-purple text-white px-4 py-2 rounded-r-md text-sm font-medium transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm">© {new Date().getFullYear()} SneakAI. Built for Sneakerheads.</p>
          <div className="flex gap-4 text-sm text-muted">
            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
            <Link to="#" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
