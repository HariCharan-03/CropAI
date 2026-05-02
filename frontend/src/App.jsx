import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './index.css';
import AuthLanding from './components/auth/AuthLanding';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import StartSection from './components/StartSection';
import FeaturesGrid from './components/FeaturesGrid';
import CtaFooter from './components/CtaFooter';

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cropai_user')) || null; }
    catch { return null; }
  });

  const handleAuth = (userData) => {
    localStorage.setItem('cropai_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('cropai_user');
    setUser(null);
  };

  return (
    <AnimatePresence mode="wait">
      {!user ? (
        <motion.div key="auth" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <AuthLanding onAuth={handleAuth} />
        </motion.div>
      ) : (
        <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
          className="bg-black min-h-screen">
          <div className="relative z-10">
            <Navbar user={user} onLogout={handleLogout} />
            <Hero />
            <div className="bg-black">
              <UploadSection />
              <StartSection />
              <FeaturesGrid />
              <CtaFooter />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
