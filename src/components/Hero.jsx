import React, { useState, useEffect } from 'react';
import { Terminal, ArrowDown, Cpu, ChevronRight, X, Mail } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import prathamPhoto from '../assets/photo_2026-05-28_15-08-26.jpg';

const Hero = () => {
  const [consoleLines, setConsoleLines] = useState([]);
  const [activeCursor, setActiveCursor] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Dynamic sub-role typewriter loop states
  const roles = [
    "AI/ML ENTHUSIAST",
    "FULLSTACK DEVELOPER",
    "CLOUD ENGINEER"
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentRole = roles[currentRoleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(prev => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      }, 75);
    }

    if (!isDeleting && typedRole === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedRole === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, currentRoleIndex]);

  // Typewriter sequence simulation
  useEffect(() => {
    const getClientDetails = () => {
      if (typeof window === 'undefined') return { auth: 'GUEST_DEVICE', kernel: 'SYNAPSE_OS' };
      const ua = window.navigator.userAgent;
      const uaLow = ua.toLowerCase();
      const platform = window.navigator.platform || '';

      // ── Mobile: iPhone model ──────────────────────────────────
      if (/iphone/i.test(ua)) {
        const match = ua.match(/iPhone OS (\d+_\d+)/);
        const version = match ? match[1].replace('_', '.') : '';
        return { auth: `IPHONE_iOS${version}`, kernel: 'APPLE_IOS' };
      }

      // ── Mobile: iPad ─────────────────────────────────────────
      if (/ipad/i.test(ua)) {
        return { auth: 'IPAD_DEVICE', kernel: 'APPLE_IPADOS' };
      }

      // ── Mobile: Android – extract device brand/model ─────────
      if (/android/i.test(ua)) {
        const modelMatch = ua.match(/\(Linux.*?;\s*([^)]+?)\s*Build/);
        if (modelMatch) {
          const raw = modelMatch[1].trim().replace(/\s+/g, '_').toUpperCase();
          // Shorten if too long
          const deviceName = raw.length > 20 ? raw.slice(0, 20) : raw;
          return { auth: deviceName, kernel: 'ANDROID_KERNEL' };
        }
        return { auth: 'ANDROID_DEVICE', kernel: 'ANDROID_KERNEL' };
      }

      // ── Desktop: Windows – use platform arch ─────────────────
      if (uaLow.includes('win')) {
        const arch = platform.includes('64') || uaLow.includes('wow64') || uaLow.includes('win64')
          ? 'WIN64' : 'WIN32';
        // Detect Windows 11 (userAgentData not always available, fallback heuristic)
        const isWin11 = uaLow.includes('windows nt 10') && (
          parseInt((ua.match(/AppleWebKit\/(\d+)/) || [])[1] || '0') > 600
        );
        return { auth: arch, kernel: isWin11 ? 'WINDOWS_NT_11' : 'WINDOWS_NT_10' };
      }

      // ── Desktop: Mac – detect Apple Silicon vs Intel ──────────
      if (uaLow.includes('mac')) {
        const isAppleSilicon = platform === 'MacIntel' && navigator.maxTouchPoints > 1;
        return {
          auth: isAppleSilicon ? 'APPLE_ARM64' : 'MACINTEL_X86',
          kernel: 'DARWIN_XNU'
        };
      }

      // ── Desktop: Linux ────────────────────────────────────────
      if (uaLow.includes('linux')) {
        return { auth: 'LINUX_X86_64', kernel: 'LINUX_KERNEL' };
      }

      return { auth: 'GUEST_DEVICE', kernel: 'SYNAPSE_OS' };
    };

    const client = getClientDetails();

    const lines = [
      { text: `$ guest_login --auth=${client.auth}`, delay: 300 },
      { text: 'AUTHENTICATING SECURE CONNECTION... APPROVED', delay: 900 },
      { text: `$ init --kernel=${client.kernel}`, delay: 1400 },
      { text: 'SYSTEM: Loading algorithmic modules... OK [4/4]', delay: 2000 },
      { text: 'SYSTEM: Syncing 3D WebGL particle node grid... OK', delay: 2600 },
      { text: 'SYSTEM: Injecting high-tech dark theme visual styles... OK', delay: 3100 },
      { text: 'READY. Enter visual interface or use interactive shell below.', delay: 3700 }
    ];

    const timers = [];

    lines.forEach((line) => {
      const timer = setTimeout(() => {
        setConsoleLines(prev => [...prev, line.text]);
      }, line.delay);
      timers.push(timer);
    });

    const cursorInterval = setInterval(() => {
      setActiveCursor(prev => !prev);
    }, 500);

    return () => {
      timers.forEach(t => clearTimeout(t));
      clearInterval(cursorInterval);
    };
  }, []);

  // Handle escape key to close modal & block body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" style={styles.heroSection}>
      {/* Visual glowing backdrop glow */}
      <div style={styles.neonGlowBg}></div>

      <div className="container" style={styles.container}>
        <div style={styles.layoutGrid}>
          {/* Main Copy */}
          <div style={styles.copyBlock}>
            <div style={styles.profileHeader}>
              <div 
                style={styles.avatarWrapper}
                onClick={() => setIsModalOpen(true)}
                className="avatar-clickable"
                title="Click to view secure profile protocol"
              >
                <img 
                  src={prathamPhoto} 
                  alt="Pratham R Vernekar" 
                  style={styles.avatarImage} 
                />
                <div style={styles.avatarScanner}></div>
              </div>
              <div style={styles.tagline}>
                <Cpu size={14} style={{ color: '#00f2fe' }} />
                <span style={styles.taglineText}>CS PROTOCOL // SECURE NODE INITIATED</span>
              </div>
            </div>

            <div className="glitch-wrapper" style={{ margin: '1rem 0' }}>
              <h1 className="glitch" data-text="PRATHAM R VERNEKAR" style={styles.title}>
                PRATHAM R VERNEKAR
              </h1>
            </div>

            <h2 style={styles.subtitle}>
              COMPUTER SCIENCE ENGINEER <br />
              <span className="glow-text">{typedRole}</span>
              <span className="typewriter-cursor">|</span>
            </h2>

            <p style={styles.description}>
              AI/ML and Cloud Developer with hands-on experience building scalable full-stack systems and integrating machine learning models into real-time applications. Strong foundation in computer vision, NLP, and high-performance APIs.
            </p>

            <div style={styles.socialGroup}>
              <a href="mailto:prathamvernekar05@gmail.com" style={styles.socialLink} className="social-hover">
                <Mail size={18} />
                <span>EMAIL</span>
              </a>
              <a href="https://github.com/prathamvernekar05" target="_blank" rel="noreferrer" style={styles.socialLink} className="social-hover">
                <Github size={18} />
                <span>GITHUB</span>
              </a>
              <a href="https://linkedin.com/in/pratham-vernekar" target="_blank" rel="noreferrer" style={styles.socialLink} className="social-hover">
                <Linkedin size={18} />
                <span>LINKEDIN</span>
              </a>
            </div>

            <div style={styles.btnGroup}>
              <button 
                onClick={() => handleScrollTo('projects')}
                style={{ ...styles.btn, ...styles.btnPrimary }}
                className="hover-btn-primary"
              >
                <span>PROJECT_DECK</span>
                <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => handleScrollTo('terminal')}
                style={{ ...styles.btn, ...styles.btnSecondary }}
                className="hover-btn-secondary"
              >
                <Terminal size={14} />
                <span>LAUNCH_SHELL</span>
              </button>
            </div>
          </div>

          {/* Interactive Shell Console — hidden on mobile */}
          {!isMobile && (
            <div style={styles.terminalWrapper}>
              <div className="glass-panel" style={styles.terminalBody}>
                <div style={styles.terminalHeader}>
                  <div style={styles.windowDots}>
                    <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }}></span>
                    <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }}></span>
                    <span style={{ ...styles.dot, backgroundColor: '#27c93f' }}></span>
                  </div>
                  <div style={styles.terminalTitle}>kernel_diag.log</div>
                  <div style={styles.terminalStatus}>SYS: ONLINE</div>
                </div>
                <div style={styles.terminalConsole}>
                  {consoleLines.map((line, idx) => (
                    <div 
                      key={idx} 
                      style={{
                        ...styles.consoleLine,
                        color: line.startsWith('$') ? '#00f2fe' : line.includes('OK') ? '#39ff14' : '#e2e8f0'
                      }}
                    >
                      {line}
                    </div>
                  ))}
                  <div style={styles.cursorLine}>
                    <span style={styles.prompt}>$</span>
                    <span style={styles.cursor}>{activeCursor ? '█' : ' '}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator — hidden on mobile */}
        {!isMobile && (
          <div
            onClick={() => handleScrollTo('about')}
            style={styles.scrollIndicator}
            className="bounce-scroll"
          >
            <span style={styles.scrollText}>SCROLL TO INITIALIZE CORE</span>
            <ArrowDown size={14} style={{ color: '#00f2fe' }} />
          </div>
        )}
      </div>

      {/* High-tech Full Size Avatar Lightbox Modal */}
      {isModalOpen && (
        <div 
          style={styles.modalOverlay} 
          onClick={() => setIsModalOpen(false)}
          className="modal-overlay-animate"
        >
          <div 
            style={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
            className="modal-content-animate"
          >
            <button 
              style={styles.modalCloseBtn} 
              onClick={() => setIsModalOpen(false)}
              className="modal-close-hover"
              title="Close secure protocol view"
            >
              <X size={18} />
            </button>

            <div style={styles.modalImageWrapper}>
              <img 
                src={prathamPhoto} 
                alt="Pratham R Vernekar" 
                style={styles.modalImage} 
              />
              <div style={styles.modalScanner}></div>
            </div>

            <div style={styles.modalInfo}>
              <h3 style={styles.modalTitle}>PRATHAM R VERNEKAR</h3>
              <p style={styles.modalSubtitle}>CS PROTOCOL // PROFILE_DETAILED_VIEW</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

const styles = {
  heroSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    background: 'radial-gradient(circle at 10% 20%, rgba(10, 6, 27, 0.4) 0%, transparent 70%)',
    overflow: 'hidden',
  },
  neonGlowBg: {
    position: 'absolute',
    top: '25%',
    left: '20%',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(127, 0, 255, 0.15) 0%, transparent 70%)',
    pointerEvents: 'none',
    filter: 'blur(50px)',
    zIndex: 1,
  },
  container: {
    width: '100%',
    paddingTop: '4rem',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '3rem',
    alignItems: 'center',
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.2rem',
    marginBottom: '2.5rem',
  },
  socialGroup: {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.8rem',
    fontWeight: '600',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
  },
  avatarWrapper: {
    position: 'relative',
    width: '120px',
    height: '120px',
    borderRadius: '18px',
    padding: '3px',
    background: 'linear-gradient(135deg, #00f2fe, #8a2be2)',
    boxShadow: '0 0 25px rgba(0, 242, 254, 0.5)',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: '15px',
    objectFit: 'cover',
    display: 'block',
    border: '1.5px solid rgba(10, 6, 27, 0.8)',
  },
  avatarScanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '2px',
    background: '#00f2fe',
    boxShadow: '0 0 8px #00f2fe',
    animation: 'scan-anim 2.5s infinite linear',
  },
  copyBlock: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  tagline: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    border: '1px solid rgba(0, 242, 254, 0.15)',
    background: 'rgba(0, 242, 254, 0.04)',
    padding: '6px 12px',
    borderRadius: '4px',
    width: 'fit-content',
    marginBottom: '1rem',
  },
  taglineText: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.7rem',
    letterSpacing: '1px',
    color: '#00f2fe',
  },
  title: {
    fontSize: '3.6rem',
    fontWeight: '900',
    color: '#e2e8f0',
    lineHeight: '1.1',
    letterSpacing: '-1px',
  },
  subtitle: {
    fontSize: '1.6rem',
    fontWeight: '700',
    color: '#94a3b8',
    lineHeight: '1.3',
    margin: '1rem 0 1.5rem 0',
  },
  description: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    maxWidth: '520px',
    marginBottom: '2rem',
    lineHeight: '1.7',
  },
  btnGroup: {
    display: 'flex',
    gap: '1rem',
  },
  btn: {
    padding: '12px 24px',
    borderRadius: '6px',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.78rem',
    fontWeight: '600',
    letterSpacing: '1px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    outline: 'none',
  },
  btnPrimary: {
    background: 'linear-gradient(90deg, #8a2be2 0%, #00f2fe 100%)',
    border: 'none',
    color: '#ffffff',
    boxShadow: '0 0 15px rgba(0, 242, 254, 0.3)',
  },
  btnSecondary: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(0, 242, 254, 0.2)',
    color: '#00f2fe',
  },
  terminalWrapper: {
    position: 'relative',
  },
  terminalBody: {
    border: '1px solid rgba(0, 242, 254, 0.2)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
  },
  terminalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(10, 6, 27, 0.7)',
    padding: '8px 12px',
    borderBottom: '1px solid rgba(0, 242, 254, 0.12)',
  },
  windowDots: {
    display: 'flex',
    gap: '6px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  terminalTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    color: '#94a3b8',
  },
  terminalStatus: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.65rem',
    color: '#64748b',
  },
  terminalConsole: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.78rem',
    padding: '1.2rem',
    minHeight: '220px',
    background: 'rgba(5, 2, 15, 0.85)',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  consoleLine: {
    lineHeight: '1.5',
    wordBreak: 'break-all',
  },
  cursorLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  prompt: {
    color: '#00f2fe',
  },
  cursor: {
    color: '#00f2fe',
    fontWeight: 'bold',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '2.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    zIndex: 10,
  },
  scrollText: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.62rem',
    letterSpacing: '2px',
    color: '#94a3b8',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(5, 2, 15, 0.85)',
    backdropFilter: 'blur(12px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    cursor: 'zoom-out',
  },
  modalContent: {
    position: 'relative',
    background: 'rgba(10, 6, 27, 0.95)',
    border: '2px solid rgba(0, 242, 254, 0.3)',
    borderRadius: '24px',
    padding: '24px',
    boxShadow: '0 0 50px rgba(0, 242, 254, 0.25), inset 0 0 20px rgba(138, 43, 226, 0.2)',
    maxWidth: '90%',
    width: '400px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
    cursor: 'default',
  },
  modalCloseBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(0, 242, 254, 0.2)',
    borderRadius: '50%',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#00f2fe',
    cursor: 'pointer',
    outline: 'none',
  },
  modalImageWrapper: {
    position: 'relative',
    width: '300px',
    height: '300px',
    borderRadius: '16px',
    padding: '4px',
    background: 'linear-gradient(135deg, #00f2fe, #8a2be2)',
    boxShadow: '0 0 35px rgba(0, 242, 254, 0.4)',
    overflow: 'hidden',
    marginTop: '10px',
  },
  modalImage: {
    width: '100%',
    height: '100%',
    borderRadius: '12px',
    objectFit: 'cover',
    display: 'block',
    border: '2px solid rgba(10, 6, 27, 0.9)',
  },
  modalScanner: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #00f2fe, transparent)',
    boxShadow: '0 0 10px #00f2fe',
    animation: 'scan-anim 3s infinite linear',
  },
  modalInfo: {
    textAlign: 'center',
    fontFamily: "'Orbitron', sans-serif",
  },
  modalTitle: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: '#e2e8f0',
    letterSpacing: '1px',
    marginBottom: '6px',
    background: 'linear-gradient(90deg, #e2e8f0, #94a3b8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  modalSubtitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    color: '#00f2fe',
    letterSpacing: '1px',
  },
};

// Insert micro animations & responsive grid overrides
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    /* ── Tablet ──────────────────────────────────────── */
    @media (max-width: 960px) {
      #hero .container {
        padding-top: 6rem;
      }
      #hero div[style*="display: grid"] {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }
      #hero h1 {
        font-size: 2.6rem !important;
      }
    }

    /* ── Mobile ──────────────────────────────────────── */
    @media (max-width: 640px) {
      #hero .container {
        padding-top: 5rem !important;
        padding-left: 1rem !important;
        padding-right: 1rem !important;
      }

      /* Single column layout */
      #hero div[style*="display: grid"] {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important;
      }

      /* Title — prevent overflow */
      #hero h1 {
        font-size: 1.85rem !important;
        letter-spacing: -0.5px !important;
        line-height: 1.1 !important;
        word-break: break-word !important;
      }

      /* Subtitle */
      #hero h2 {
        font-size: 0.95rem !important;
        margin: 0.5rem 0 1rem 0 !important;
      }

      /* Description */
      #hero p {
        font-size: 0.8rem !important;
        max-width: 100% !important;
        line-height: 1.6 !important;
      }

      /* Profile row */
      #hero div[style*="alignItems: center; gap: 1.2rem"] {
        gap: 0.75rem !important;
      }

      /* Avatar smaller */
      #hero div[style*="width: 120px"] {
        width: 72px !important;
        height: 72px !important;
        min-width: 72px !important;
      }

      /* Tagline text */
      #hero span[style*="font-size: 0.7rem"] {
        font-size: 0.58rem !important;
      }

      /* Buttons — stack vertically, full width */
      #hero div[style*="gap: 1rem"][style*="display: flex"] {
        flex-direction: column !important;
        gap: 0.65rem !important;
        width: 100% !important;
      }
      #hero button {
        width: 100% !important;
        justify-content: center !important;
        padding: 11px 16px !important;
      }

      /* Hide the terminal panel on mobile */
      #hero div[style*="terminalWrapper"],
      #hero div[style*="position: relative"][style*="terminalBody"] {
        display: none !important;
      }

      /* Hide scroll indicator on mobile */
      #hero div[style*="position: absolute"][style*="bottom: 2.5rem"] {
        display: none !important;
      }
    }

    /* ── Button hover effects ────────────────────────── */
    .hover-btn-primary:hover {
      box-shadow: 0 0 25px rgba(0, 242, 254, 0.5) !important;
      transform: translateY(-2px);
    }
    
    .hover-btn-secondary:hover {
      background: rgba(0, 242, 254, 0.08) !important;
      border-color: rgba(0, 242, 254, 0.4) !important;
      transform: translateY(-2px);
    }
    
    .social-hover:hover {
      color: #00f2fe !important;
      text-shadow: 0 0 10px rgba(0, 242, 254, 0.5);
      transform: translateY(-2px);
    }

    @keyframes bounce-anim {
      0%, 100% { transform: translateY(0) translateX(-50%); }
      50% { transform: translateY(6px) translateX(-50%); }
    }
    
    .bounce-scroll {
      animation: bounce-anim 1.8s infinite ease-in-out;
    }

    @keyframes scan-anim {
      0% { top: 0%; }
      50% { top: 100%; }
      100% { top: 0%; }
    }

    @keyframes cursor-blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }

    .typewriter-cursor {
      color: #00f2fe;
      margin-left: 4px;
      font-weight: 700;
      animation: cursor-blink 0.8s step-end infinite;
    }

    .avatar-clickable {
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    .avatar-clickable:hover {
      transform: scale(1.04) translateY(-2px);
      box-shadow: 0 0 35px rgba(0, 242, 254, 0.8) !important;
    }

    @keyframes modalFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes modalScaleUp {
      from { transform: scale(0.9) translateY(20px); opacity: 0; }
      to { transform: scale(1) translateY(0); opacity: 1; }
    }
    .modal-overlay-animate {
      animation: modalFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .modal-content-animate {
      animation: modalScaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .modal-close-hover {
      transition: all 0.25s ease;
    }
    .modal-close-hover:hover {
      transform: rotate(90deg) scale(1.08);
      background: rgba(255, 95, 86, 0.15) !important;
      color: #ff5f56 !important;
      border-color: rgba(255, 95, 86, 0.4) !important;
    }
  `;
  document.head.appendChild(styleEl);
}

export default Hero;
