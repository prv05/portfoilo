import React, { useState, useEffect } from 'react';
import { Terminal, Cpu, HardDrive, Wifi, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [latency, setLatency] = useState(24);
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Real-time HUD stats
  useEffect(() => {
    const latencyInterval = setInterval(() => {
      setLatency(prev => {
        const change = Math.floor(Math.random() * 7) - 3;
        const next = prev + change;
        return next > 40 ? 40 : next < 12 ? 12 : next;
      });
    }, 1500);

    const timeInterval = setInterval(() => {
      const now = new Date();
      setTime(now.toTimeString().split(' ')[0]);
    }, 1000);

    return () => {
      clearInterval(latencyInterval);
      clearInterval(timeInterval);
    };
  }, []);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false); // close menu after click
  };

  const navItems = [
    { id: 'hero',     num: '01_', label: 'HERO'  },
    { id: 'about',    num: '02_', label: 'CORE'  },
    { id: 'projects', num: '03_', label: 'DECK'  },
    { id: 'timeline', num: '04_', label: 'TRAIL' },
    { id: 'terminal', num: '05_', label: 'SHELL' },
  ];

  return (
    <header style={styles.header}>
      {/* Top HUD gradient bar */}
      <div style={styles.hudTopLine} />

      <div style={styles.navContainer}>
        {/* Brand logo */}
        <div style={styles.brandGroup}>
          <Terminal size={18} style={styles.brandIcon} />
          <span style={styles.brandText}>
            PRV <span style={styles.brandVersion}>// SYSTEM.v1</span>
          </span>
        </div>

        {/* HUD Stats — desktop only */}
        {!isMobile && (
          <div style={styles.dashboard}>
            <div style={styles.statBox}>
              <Cpu size={12} style={styles.statIcon} />
              <span style={styles.statLabel}>CORE: </span>
              <span style={styles.statVal}>OK [3.8GHz]</span>
            </div>
            <div style={styles.statBox}>
              <HardDrive size={12} style={styles.statIcon} />
              <span style={styles.statLabel}>RAM: </span>
              <span style={styles.statVal}>8.4 GB / 32GB</span>
            </div>
            <div style={styles.statBox}>
              <Wifi size={12} style={{ ...styles.statIcon, color: '#39ff14' }} />
              <span style={styles.statLabel}>PING: </span>
              <span style={{ ...styles.statVal, color: '#39ff14' }}>{latency}ms</span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>SYS_TIME: </span>
              <span style={styles.statVal}>{time || '00:00:00'}</span>
            </div>
          </div>
        )}

        {/* Desktop nav links */}
        {!isMobile && (
          <nav style={styles.navLinks}>
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={styles.navLink}
                className="nav-btn-hover"
              >
                <span style={styles.linkNum}>{item.num}</span>{item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Mobile hamburger button */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            style={styles.hamburger}
            aria-label="Toggle navigation menu"
          >
            {menuOpen
              ? <X size={22} style={{ color: '#00f2fe' }} />
              : <Menu size={22} style={{ color: '#00f2fe' }} />
            }
          </button>
        )}
      </div>

      {/* Mobile slide-down menu */}
      {isMobile && menuOpen && (
        <nav style={styles.mobileMenu}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={styles.mobileNavLink}
              className="mobile-nav-btn-hover"
            >
              <span style={styles.mobileLinkNum}>{item.num}</span>
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 999,
    background: 'rgba(3, 0, 11, 0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(0, 242, 254, 0.12)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
  },
  hudTopLine: {
    height: '2px',
    width: '100%',
    background: 'linear-gradient(90deg, #8a2be2 0%, #00f2fe 50%, #ff007f 100%)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1.5rem',
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  },
  brandGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    flexShrink: 0,
  },
  brandIcon: {
    color: '#00f2fe',
    filter: 'drop-shadow(0 0 4px rgba(0, 242, 254, 0.6))',
  },
  brandText: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#e2e8f0',
    letterSpacing: '1px',
    whiteSpace: 'nowrap',
  },
  brandVersion: {
    color: '#94a3b8',
    fontSize: '0.7rem',
    fontWeight: '400',
  },
  dashboard: {
    display: 'flex',
    gap: '1.2rem',
    alignItems: 'center',
    background: 'rgba(0, 242, 254, 0.03)',
    border: '1px solid rgba(0, 242, 254, 0.08)',
    borderRadius: '4px',
    padding: '4px 12px',
  },
  statBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.68rem',
    fontFamily: "'Fira Code', monospace",
  },
  statIcon: { color: '#94a3b8' },
  statLabel: { color: '#64748b' },
  statVal: { color: '#e2e8f0' },
  navLinks: {
    display: 'flex',
    gap: '0.5rem',
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    fontWeight: '500',
    letterSpacing: '1px',
    padding: '6px 10px',
    borderRadius: '4px',
    transition: 'all 0.3s ease',
    outline: 'none',
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
  },
  linkNum: {
    color: '#00f2fe',
    fontSize: '0.65rem',
    marginRight: '2px',
  },
  // ── Mobile hamburger ───────────────────────────────────────
  hamburger: {
    background: 'none',
    border: '1px solid rgba(0, 242, 254, 0.25)',
    borderRadius: '6px',
    padding: '6px 8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    outline: 'none',
    transition: 'all 0.2s ease',
  },
  // ── Mobile dropdown menu ───────────────────────────────────
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    background: 'rgba(3, 0, 11, 0.97)',
    borderTop: '1px solid rgba(0, 242, 254, 0.15)',
    padding: '0.5rem 0',
  },
  mobileNavLink: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.82rem',
    fontWeight: '600',
    letterSpacing: '1.5px',
    padding: '0.9rem 1.5rem',
    textAlign: 'left',
    outline: 'none',
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    transition: 'all 0.2s ease',
    width: '100%',
  },
  mobileLinkNum: {
    color: '#00f2fe',
    fontSize: '0.7rem',
    marginRight: '8px',
    fontWeight: '400',
  },
};

// Hover effects
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .nav-btn-hover:hover {
      color: #00f2fe !important;
      background: rgba(0, 242, 254, 0.06) !important;
      box-shadow: 0 0 10px rgba(0, 242, 254, 0.1);
      transform: translateY(-1px);
    }
    .mobile-nav-btn-hover:hover {
      color: #00f2fe !important;
      background: rgba(0, 242, 254, 0.06) !important;
      padding-left: 2rem !important;
    }
  `;
  document.head.appendChild(styleEl);
}

export default Navbar;
