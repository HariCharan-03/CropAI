import { useState } from 'react';
import { ArrowUpRight, Leaf, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const links = [
  { label: 'Home',         id: 'home' },
  { label: 'Analyze',      id: 'upload' },
  { label: 'Features',     id: 'features' },
  { label: 'How It Works', id: 'how-it-works' },
];

const Navbar = ({ user, onLogout }) => {
  const [showMenu, setShowMenu] = useState(false);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.875rem 3rem',
      background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, transparent 100%)',
    }}>
      {/* Logo */}
      <button onClick={() => scrollTo('home')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', cursor: 'pointer' }}>
        <Leaf size={18} style={{ color: '#22c55e' }} />
        <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: '1.1rem', color: 'white', letterSpacing: '-0.02em' }}>CropAI</span>
      </button>

      {/* Centre nav pill */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.125rem',
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.14)',
        borderRadius: 9999, padding: '0.3rem 0.4rem',
      }}>
        {links.map((l) => (
          <button key={l.id} onClick={() => scrollTo(l.id)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: 'rgba(255,255,255,0.65)', fontFamily: 'Barlow, sans-serif',
            fontWeight: 400, fontSize: '0.8rem', padding: '0.375rem 0.875rem',
            borderRadius: 9999, transition: 'color 0.15s, background 0.15s', whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; e.currentTarget.style.background = 'transparent'; }}>
            {l.label}
          </button>
        ))}
      </div>

      {/* Right: User menu or CTA */}
      {user ? (
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowMenu(s => !s)} style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            borderRadius: 9999, padding: '0.4rem 0.9rem 0.4rem 0.6rem', cursor: 'pointer',
          }}>
            {/* Avatar */}
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              background: 'linear-gradient(135deg,#22c55e,#16a34a)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.7rem', fontWeight: 700, color: 'white', fontFamily: 'Barlow,sans-serif',
              flexShrink: 0,
            }}>
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span style={{ color: 'white', fontFamily: 'Barlow,sans-serif', fontSize: '0.8rem', fontWeight: 500 }}>
              {user.name?.split(' ')[0]}
            </span>
            <ChevronDown size={13} style={{ color: 'rgba(255,255,255,0.5)', transform: showMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                style={{
                  position: 'absolute', top: 'calc(100% + 0.5rem)', right: 0, minWidth: 180,
                  background: 'rgba(10,10,10,0.92)', backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.12)', borderRadius: '0.875rem',
                  padding: '0.4rem', boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
                }}>
                <div style={{ padding: '0.6rem 0.875rem 0.5rem', borderBottom: '1px solid rgba(255,255,255,0.07)', marginBottom: '0.3rem' }}>
                  <p style={{ color: 'white', fontFamily: 'Barlow,sans-serif', fontSize: '0.82rem', fontWeight: 600 }}>{user.name}</p>
                  <p style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Barlow,sans-serif', fontSize: '0.72rem', marginTop: 2 }}>{user.email}</p>
                </div>
                <button onClick={() => { setShowMenu(false); onLogout(); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.55rem 0.875rem', background: 'none', border: 'none', cursor: 'pointer',
                    color: '#f87171', fontFamily: 'Barlow,sans-serif', fontSize: '0.8rem', fontWeight: 500,
                    borderRadius: '0.5rem', transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(248,113,113,0.08)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                  <LogOut size={13} /> Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <button onClick={() => scrollTo('upload')} className="btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.78rem' }}>
          Get Started <ArrowUpRight size={13} strokeWidth={2.5} />
        </button>
      )}
    </nav>
  );
};

export default Navbar;
