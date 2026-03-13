import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'framer-motion';

// Auth
import useAuthStore from './store/authStore';

// Layout
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';
import ProtectedRoute from './components/ui/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Discover from './pages/Discover';
import Recommendations from './pages/Recommendations';
import SneakerDetail from './pages/SneakerDetail';
import Dashboard from './pages/Dashboard';
import Compare from './pages/Compare';
import Quiz from './pages/Quiz';
import PriceTracker from './pages/PriceTracker';
import Admin from './pages/Admin';

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className="w-full h-full"
  >
    {children}
  </motion.div>
);

const Layout = () => {
  const location = useLocation();
  const { initAuth } = useAuthStore();

  // Start listening to Firebase auth state once when the app mounts
  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe(); // cleanup listener on unmount
  }, [initAuth]);

  return (
    <div className="flex flex-col min-h-screen bg-dark text-white font-body selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route index element={<PageWrapper><Landing /></PageWrapper>} />
            <Route path="login" element={<PageWrapper><Login /></PageWrapper>} />
            <Route path="register" element={<PageWrapper><Register /></PageWrapper>} />
            <Route path="discover" element={<PageWrapper><Discover /></PageWrapper>} />
            <Route path="sneaker/:slug" element={<PageWrapper><SneakerDetail /></PageWrapper>} />

            {/* Protected Routes */}
            <Route path="recommendations" element={<ProtectedRoute><PageWrapper><Recommendations /></PageWrapper></ProtectedRoute>} />
            <Route path="dashboard" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
            <Route path="compare" element={<ProtectedRoute><PageWrapper><Compare /></PageWrapper></ProtectedRoute>} />
            <Route path="quiz" element={<ProtectedRoute><PageWrapper><Quiz /></PageWrapper></ProtectedRoute>} />
            <Route path="prices" element={<ProtectedRoute><PageWrapper><PriceTracker /></PageWrapper></ProtectedRoute>} />
            <Route path="admin" element={<ProtectedRoute><PageWrapper><Admin /></PageWrapper></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" richColors />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<Layout />} />
      </Routes>
    </Router>
  );
}

export default App;
