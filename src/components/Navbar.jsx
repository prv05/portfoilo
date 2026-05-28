import React, { useState, useEffect } from 'react';
import { Terminal, Cpu, HardDrive, Wifi } from 'lucide-react';

const Navbar = () => {
  const [latency, setLatency] = useState(24);
  const [time, setTime] = useState('');
  
  // Real-time micro-jitter for high-fidelity interactive simulation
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
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header style={styles.header}>
      {/* Top HUD decoration bar */}
      <div style={styles.hudTopLine}></div>
      
      <div style={styles.navContainer}>
        {/* Futuristic System Logo */}
        <div style={styles.brandGroup}>
          <Terminal size={18} style={styles.brandIcon} />
          <span style={styles.brandText}>
            PRV <span style={styles.brandVersion}>// SYSTEM.v1</span>
          </span>
        </div>

        {/* HUD Stats Dashboard (Hidden on small mobile) */}
        <div className="hud-dashboard" style={styles.dashboard}>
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

        {/* Navigation Deck */}
        <nav style={styles.navLinks}>
          <button onClick={() => handleNavClick('hero')} style={styles.navLink}>
            <span style={styles.linkNum}>01_</span>HERO
          </button>
          <button onClick={() => handleNavClick('about')} style={styles.navLink}>
            <span style={styles.linkNum}>02_</span>CORE
          </button>
          <button onClick={() => handleNavClick('projects')} style={styles.navLink}>
            <span style={styles.linkNum}>03_</span>DECK
          </button>
          <button onClick={() => handleNavClick('timeline')} style={styles.navLink}>
            <span style={styles.linkNum}>04_</span>TRAIL
          </button>
          <button onClick={() => handleNavClick('terminal')} style={styles.navLink}>
            <span style={styles.linkNum}>05_</span>SHELL
          </button>
        </nav>
      </div>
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
    background: 'rgba(3, 0, 11, 0.65)',
    backdropFilter: 'blur(10px)',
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
    padding: '0.8rem 2rem',
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%',
  },
  brandGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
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
  statIcon: {
    color: '#94a3b8',
  },
  statLabel: {
    color: '#64748b',
  },
  statVal: {
    color: '#e2e8f0',
  },
  navLinks: {
    display: 'flex',
    gap: '1rem',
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
    padding: '6px 12px',
    borderRadius: '4px',
    transition: 'all 0.3s ease',
    outline: 'none',
    display: 'flex',
    alignItems: 'center',
  },
  linkNum: {
    color: '#00f2fe',
    fontSize: '0.65rem',
    marginRight: '2px',
  },
};

// Add responsive override for media query to hide dashboard on mobile devices
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 900px) {
      .hud-dashboard {
        display: none !important;
      }
    }
    header button:hover {
      color: #00f2fe !important;
      background: rgba(0, 242, 254, 0.06) !important;
      box-shadow: 0 0 10px rgba(0, 242, 254, 0.1);
      transform: translateY(-1px);
    }
  `;
  document.head.appendChild(styleEl);
}

export default Navbar;
