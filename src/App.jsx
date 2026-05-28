import React from 'react';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Terminal from './components/Terminal';
import PratBot from './components/PratBot';

function App() {
  return (
    <>
      {/* 3D Background Canvas Layer */}
      <ThreeBackground />
      
      {/* Cyber Grid Styling HUD Overlays */}
      <div className="cyber-grid"></div>
      <div className="cyber-radial"></div>
      <div className="scanline"></div>

      {/* Futuristic Cockpit Navbar */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main style={styles.main}>
        {/* Section 01: Hero Intro */}
        <Hero />

        {/* Section 02: About & Skills + Sorting visualizer */}
        <About />

        {/* Section 03: Projects Deck with 3D Tilt */}
        <Projects />

        {/* Section 04: Academic Timeline */}
        <Timeline />

        {/* Section 05: Dev Command Shell Terminal & Contact */}
        <Terminal />
      </main>

      {/* Futuristic PRAT AI Chatbot */}
      <PratBot />

      {/* Tech Footer */}
      <footer style={styles.footer}>
        <div className="container" style={styles.footerContainer}>
          <div style={styles.footerRow}>
            <div style={styles.footerLeft}>
              <span style={styles.copyright}>
                © {new Date().getFullYear()} Pratham Vernekar. All Rights Reserved.
              </span>
              <span style={styles.cryptHash}>
                SECURE_HASH: SHA-256 [e3b0c442...85a30813]
              </span>
            </div>
            
            <div style={styles.footerRight}>
              <div style={styles.statusDotGroup}>
                <span style={styles.statusDot}></span>
                <span style={styles.statusText}>ALL_NODES_OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

const styles = {
  main: {
    position: 'relative',
    zIndex: 10,
  },
  footer: {
    borderTop: '1px solid rgba(0, 242, 254, 0.1)',
    background: 'rgba(3, 0, 11, 0.85)',
    backdropFilter: 'blur(10px)',
    padding: '2rem 0',
    position: 'relative',
    zIndex: 20,
  },
  footerContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  footerLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  copyright: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.68rem',
    letterSpacing: '1px',
    color: '#64748b',
  },
  cryptHash: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.55rem',
    color: '#475569',
  },
  footerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  statusDotGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  statusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#39ff14',
    boxShadow: '0 0 8px #39ff14',
  },
  statusText: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.62rem',
    color: '#64748b',
    letterSpacing: '0.5px',
  },
};

// CSS injected styling for layout and responsive resets
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 600px) {
      footer div[style*="display: flex; justify-content: space-between"] {
        flex-direction: column !important;
        align-items: flex-start !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}

export default App;
