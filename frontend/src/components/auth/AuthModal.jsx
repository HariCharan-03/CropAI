import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf } from 'lucide-react';

export default function AuthModal({ mode: initialMode, onClose, onAuth }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const switchMode = (newMode) => {
    if (mode === newMode) return;
    setMode(newMode);
    setError(''); setName(''); setEmail(''); setPassword(''); setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 650));

    if (mode === 'signup') {
      if (!name.trim()) { setError('Please enter your full name.'); setLoading(false); return; }
      if (!email.includes('@')) { setError('Enter a valid email address.'); setLoading(false); return; }
      if (password.length < 6) { setError('Password must be at least 6 characters.'); setLoading(false); return; }
      if (password !== confirmPassword) { setError('Passwords do not match.'); setLoading(false); return; }
      
      const users = JSON.parse(localStorage.getItem('cropai_users') || '[]');
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        setError('Email already registered. Please login.'); setLoading(false); return;
      }
      users.push({ name, email: email.toLowerCase(), password });
      localStorage.setItem('cropai_users', JSON.stringify(users));
      onAuth({ name, email: email.toLowerCase() });
    } else {
      const users = JSON.parse(localStorage.getItem('cropai_users') || '[]');
      const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!found) { setError('Invalid email or password.'); setLoading(false); return; }
      onAuth({ name: found.name, email: found.email });
    }
    setLoading(false);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Deep dark gradient overlay over the video */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md" 
        onClick={onClose} 
      />

      {/* Background Neon Orbs (Floating behind the card) */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none"
      />
      <motion.div 
        animate={{ y: [0, 20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-violet-600/30 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Main Glass Card */}
      <motion.div
        className="relative w-full max-w-[420px] rounded-[24px] p-8 overflow-hidden z-10"
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255,255,255,0.05), 0 0 40px rgba(138,43,226,0.15)'
        }}
        initial={{ scale: 0.95, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 30 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
      >
        {/* Grain Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* Header */}
        <div className="text-center mb-6 relative z-10">
          <h2 className="font-['Syne'] text-3xl font-bold text-white mb-1">
            Welcome to CropAI
          </h2>
          <p className="font-['DM_Sans'] text-white/50 text-sm">
            Diagnosing plant health at the speed of light.
          </p>
        </div>

        {/* Pill Toggle */}
        <div className="flex bg-black/40 rounded-full p-1 mb-8 relative z-10 border border-white/5">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`flex-1 py-2 rounded-full text-sm font-['DM_Sans'] font-medium transition-all ${mode === 'login' ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'text-white/40 hover:text-white/70'}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className={`flex-1 py-2 rounded-full text-sm font-['DM_Sans'] font-medium transition-all ${mode === 'signup' ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'text-white/40 hover:text-white/70'}`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-4"
            >
              {mode === 'signup' && (
                <div className="glass-input-wrapper">
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    className="glass-input" 
                    placeholder=" " 
                    required
                  />
                  <label className="glass-label">Full Name</label>
                </div>
              )}

              <div className="glass-input-wrapper">
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input" 
                  placeholder=" " 
                  required
                />
                <label className="glass-label">Email Address</label>
              </div>

              <div className="glass-input-wrapper">
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input" 
                  placeholder=" " 
                  required
                />
                <label className="glass-label">Password</label>
              </div>

              {mode === 'signup' && (
                <div className="glass-input-wrapper">
                  <input 
                    type="password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="glass-input" 
                    placeholder=" " 
                    required
                  />
                  <label className="glass-label">Confirm Password</label>
                </div>
              )}

              {mode === 'login' && (
                <div className="flex justify-end">
                  <a href="#" className="text-cyan-400 text-xs font-['DM_Sans'] hover:text-cyan-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {error && (
            <p className="text-rose-400 text-sm font-['DM_Sans'] text-center">{error}</p>
          )}

          {/* Primary CTA Button */}
          <motion.button 
            type="submit" 
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }} 
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className={`w-full py-3.5 rounded-xl text-white font-['Syne'] font-bold text-lg transition-all shadow-[0_0_20px_rgba(138,43,226,0.3)] ${loading ? 'opacity-50 cursor-not-allowed bg-violet-800' : 'bg-gradient-to-r from-violet-600 to-cyan-500 hover:brightness-110 hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]'}`}
          >
            {loading ? 'Processing...' : (mode === 'signup' ? 'Create Account' : 'Log In')}
          </motion.button>
        </form>



      </motion.div>
    </motion.div>
  );
}
