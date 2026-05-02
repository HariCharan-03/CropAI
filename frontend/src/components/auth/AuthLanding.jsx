import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf } from 'lucide-react';
import AuthModal from './AuthModal';

const HERO_VIDEO = 'https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4';

export default function AuthLanding({ onAuth }) {
  const [modal, setModal] = useState(null); // null | 'login' | 'signup'

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      
      {/* Dark Overlays for text contrast */}
      <div className="absolute inset-0 bg-black/40 z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-0" />

      {/* Navbar */}
      <nav className="relative z-20 px-6 py-8 w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf size={24} className="text-green-500" />
          <span className="font-['Instrument_Serif'] italic text-2xl text-white tracking-tight">CropAI</span>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setModal('login')} 
            className="text-white/80 hover:text-white transition-colors font-medium text-sm px-4 py-2 font-['Barlow']"
          >
            Log in
          </button>
          <button 
            onClick={() => setModal('signup')} 
            className="btn-ghost shadow-lg border-white/20"
          >
            Sign up
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05] mb-6 font-['Instrument_Serif']"
        >
          Detect crop diseases <br/><em className="italic text-white/80">instantly.</em>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/70 max-w-2xl text-lg md:text-xl font-light mb-10 font-['Barlow']"
        >
          Upload a photo of your plant leaf and let our advanced AI model diagnose its health, providing actionable treatment recommendations in seconds.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }} 
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <button 
            onClick={() => setModal('signup')} 
            className="btn-primary text-base px-8 py-3.5 shadow-2xl shadow-green-500/20"
          >
            Get Started Free
          </button>
        </motion.div>
      </main>

      {/* Auth Modal */}
      <AnimatePresence>
        {modal && <AuthModal mode={modal} onClose={() => setModal(null)} onAuth={onAuth} />}
      </AnimatePresence>
    </div>
  );
}
