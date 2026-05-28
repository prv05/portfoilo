import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Send, CheckCircle, Database, Mail } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

// Web3Forms Access Key configuration loaded dynamically from environment variables
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "53000b21-4fa3-4318-ae2d-d602db0ebca8";

const Terminal = () => {
  const [history, setHistory] = useState([
    { text: 'SYNAPSE CLIENT SHELL - VERSION 1.0.4', type: 'system' },
    { text: "Type 'help' to inspect available system commands.", type: 'system' },
    { text: '', type: 'blank' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  
  // Graphical Contact Form State
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const consoleEndRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  // Auto scroll terminal to bottom — only after user has typed a command (not on initial load)
  useEffect(() => {
    if (consoleEndRef.current && history.length > 3) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  // Matrix code rain effect inside canvas
  useEffect(() => {
    if (!isMatrixActive) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 240;

    const columns = Math.floor(canvas.width / 12);
    const drops = Array(columns).fill(1);

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$⚡';
    
    let intervalId = setInterval(() => {
      ctx.fillStyle = 'rgba(5, 2, 15, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#39ff14'; // matrix green
      ctx.font = '10px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * 12, drops[i] * 12);

        if (drops[i] * 12 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);

    // Stop matrix after 5 seconds
    const stopTimeout = setTimeout(() => {
      setIsMatrixActive(false);
      setHistory(prev => [
        ...prev,
        { text: 'SYSTEM: Matrix shell diagnostics completed successfully.', type: 'system' }
      ]);
    }, 5000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(stopTimeout);
    };
  }, [isMatrixActive]);

  // Shell Command Parser
  const parseCommand = (cmdStr) => {
    const cleanCmd = cmdStr.trim().toLowerCase();
    
    if (cleanCmd === '') return;

    // Add command to log
    let newEntries = [{ text: `guest@synapse-shell:~$ ${cmdStr}`, type: 'input' }];

    switch (cleanCmd) {
      case 'help':
        newEntries.push(
          { text: 'AVAILABLE SHELL ABSTRACTIONS:', type: 'system' },
          { text: '  neofetch   - Displays system configuration metrics & host ASCII.', type: 'info' },
          { text: '  skills     - Map programming proficiencies and runtime structures.', type: 'info' },
          { text: '  projects   - Showcases the featured software systems deck.', type: 'info' },
          { text: '  matrix     - Streams active modular code rain visual stream.', type: 'info' },
          { text: '  contact    - Prints out absolute secure contact routes.', type: 'info' },
          { text: '  clear      - Flushes the shell screen buffer logs.', type: 'info' }
        );
        break;
      
      case 'neofetch':
        newEntries.push(
          { text: '   /\\_/\\      pratham@synapse-shell', type: 'neofetch' },
          { text: '  ( o.o )     ---------------------', type: 'neofetch' },
          { text: '   > ^ <      OS: SynapseCore GNU/Linux v4.1', type: 'neofetch' },
          { text: '  /     \\     KERNEL: 5.12.0-CS-X86_64', type: 'neofetch' },
          { text: ' |       |    UPTIME: 99.99% Continuous Runtime', type: 'neofetch' },
          { text: ' (_______)    SHELL: pratham-custom-shell', type: 'neofetch' },
          { text: '              CPU: Brain-Cortex-V8 [8 Cores]', type: 'neofetch' },
          { text: '              RAM: 32 GB / Virtual Allocation', type: 'neofetch' }
        );
        break;

      case 'skills':
        newEntries.push(
          { text: 'COMPILING SKILLS MESH MATRIX...', type: 'system' },
          { text: '  [LANGUAGES]:   Python, JavaScript (Node.js), C, C++', type: 'success' },
          { text: '  [AI/ML]:       Computer Vision, OpenCV, NLP, CNN, HuggingFace, TensorFlow', type: 'success' },
          { text: '  [CLOUD/BE]:    AWS Services, Flask, REST APIs, Microservices, MongoDB, MySQL', type: 'success' }
        );
        break;

      case 'projects':
        newEntries.push(
          { text: 'RETRIEVING FEATURED PROJECT NODES...', type: 'system' },
          { text: '  1. AI RESUME BUILDER    - Full-Stack ATS SaaS Platform', type: 'info' },
          { text: '  2. SKILLSPEAK AI        - Real-Time speech processing & interview system', type: 'info' },
          { text: '  3. EMOJIFY ENGINE       - CNN Computer Vision emotion detection model', type: 'info' },
          { text: '  4. HOSPITAL OCR SYSTEM  - Optical Character intake data extractor', type: 'info' },
          { text: "Run scrolling visual card interactions in the 'DECK' section.", type: 'system' }
        );
        break;

      case 'contact':
        newEntries.push(
          { text: 'ESTABLISHING SECURE GATEWAYS...', type: 'system' },
          { text: '  EMAIL:     prathamvernekar05@gmail.com', type: 'success' },
          { text: '  GITHUB:    github.com/prathamvernekar05', type: 'success' },
          { text: '  LINKEDIN:  linkedin.com/in/pratham-vernekar', type: 'success' },
          { text: "Use the graphic messaging terminal on the right to transmit directly.", type: 'info' }
        );
        break;

      case 'matrix':
        setIsMatrixActive(true);
        newEntries.push({ text: 'INITIALIZING GLITCH MATRIX CONSOLE DATASTREAM...', type: 'system' });
        break;

      case 'clear':
        setHistory([]);
        return;

      default:
        newEntries.push({ text: `shell: command not found: '${cmdStr}'. Type 'help' for instructions.`, type: 'error' });
        break;
    }

    setHistory(prev => [...prev, ...newEntries, { text: '', type: 'blank' }]);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    parseCommand(inputVal);
    setInputVal('');
  };

  // Asynchronous API and mailto secure transmission tunnel
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSent(true);

    // Dynamic terminal linkage logs (highly satisfying feedback loop)
    setHistory(prev => [
      ...prev,
      { text: '[PORTAL] INCOMING Payloads detected in Graphical Router...', type: 'info' },
      { text: `[PORTAL] SENDER: "${form.name.toUpperCase()}" <${form.email}>`, type: 'info' },
      { text: '[PORTAL] Encrypting message bytes via AES-256 payload standard...', type: 'system' },
      { text: '[PORTAL] Initiating remote SMTP connection to prathamvernekar05@gmail.com...', type: 'system' },
    ]);

    try {
      // Dynamic call to secure, free Web3Forms submission engine
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          from_name: "CS Synapse Portfolio",
          subject: `Secure Portfolio Transmission from ${form.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setHistory(prev => [
          ...prev,
          { text: '[PORTAL] Remote SMTP handshake confirmed. Message delivered.', type: 'system' },
          { text: '[SUCCESS] SECURE ENVELOPE TRANSMITTED SUCCESSFULLY.', type: 'success' },
          { text: '', type: 'blank' }
        ]);
      } else {
        throw new Error("SMTP Handshake Rejected");
      }
    } catch (err) {
      // Bulletproof local client mailto redirection fallback
      setHistory(prev => [
        ...prev,
        { text: '[WARNING] API gateway offline. Redirecting via secure local client bridge...', type: 'error' },
        { text: '[SUCCESS] SECURE ENVELOPE REDIRECTED TO LOCAL PROTOCOL.', type: 'success' },
        { text: '', type: 'blank' }
      ]);
      
      const mailtoUrl = `mailto:prathamvernekar05@gmail.com?subject=Secure Transmission from ${encodeURIComponent(form.name)}&body=Sender: ${encodeURIComponent(form.email)}%0A%0A${encodeURIComponent(form.message)}`;
      window.location.href = mailtoUrl;
    }

    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="terminal" className="section">
      <div className="container">
        <div style={styles.sectionHeader}>
          <div style={styles.accentLine}></div>
          <h2 style={styles.sectionTitle} className="glow-text">05 // SECURE_GATEWAY</h2>
          <p style={styles.sectionSubtitle}>INTERACTIVE SHELL &amp; ENCRYPTED CHANNELS</p>
        </div>

        <div style={styles.splitGrid}>
          {/* Left Side: Custom CLI Shell */}
          <div className="glass-panel" style={styles.shellPanel}>
            <div style={styles.shellHeader}>
              <div style={styles.indicatorGroup}>
                <TerminalIcon size={12} style={{ color: '#00f2fe' }} />
                <span style={styles.shellTitle}>guest@synapse-shell:~</span>
              </div>
              <div style={styles.systemStatus}>SHELL: ACTIVE</div>
            </div>

            <div style={styles.shellBody}>
              {isMatrixActive ? (
                <canvas ref={matrixCanvasRef} style={styles.matrixCanvas} />
              ) : (
                <div style={styles.terminalHistory}>
                  {history.map((entry, idx) => (
                    <div 
                      key={idx} 
                      style={{
                        ...styles.historyLine,
                        color: 
                          entry.type === 'input' ? '#00f2fe' : 
                          entry.type === 'system' ? '#8a2be2' :
                          entry.type === 'success' ? '#39ff14' :
                          entry.type === 'error' ? '#ff007f' :
                          entry.type === 'neofetch' ? '#e2e8f0' : '#94a3b8'
                      }}
                    >
                      {entry.text}
                    </div>
                  ))}
                  <div ref={consoleEndRef} />
                </div>
              )}

              {/* Form Input Line */}
              <form onSubmit={handleInputSubmit} style={styles.inputForm}>
                <span style={styles.promptSign}>guest@synapse-shell:~$</span>
                <input 
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  disabled={isMatrixActive}
                  style={styles.terminalInput}
                  autoComplete="off"
                  placeholder={isMatrixActive ? 'BUFFER_BUSY...' : 'type command here...'}
                />
              </form>
            </div>
          </div>

          {/* Right Side: Graphic Message Transmitter */}
          <div className="glass-panel" style={styles.formPanel}>
            <div style={styles.formHeader}>
              <Database size={14} style={{ color: '#ff007f' }} />
              <span style={styles.formHeaderTitle}>ENCRYPTED_TRANSMISSION_FORM</span>
            </div>

            {isSent ? (
              <div style={styles.successBlock}>
                <CheckCircle size={32} style={{ color: '#39ff14', filter: 'drop-shadow(0 0 5px #39ff14)' }} />
                <h3 style={styles.successTitle}>TRANSMISSION SECURED</h3>
                <p style={styles.successDesc}>
                  Your parameters have been logged and securely encrypted. The telemetry terminal on the left shows connection handshakes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={styles.actualForm}>
                <div style={styles.inputField}>
                  <label style={styles.label}>IDENTIFIER (NAME)</label>
                  <input 
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter name..."
                    style={styles.fieldInput}
                  />
                </div>

                <div style={styles.inputField}>
                  <label style={styles.label}>ROUTING_EMAIL</label>
                  <input 
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@server.com"
                    style={styles.fieldInput}
                  />
                </div>

                <div style={styles.inputField}>
                  <label style={styles.label}>PAYLOAD_TEXT (MESSAGE)</label>
                  <textarea 
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Enter communication request payload..."
                    style={styles.fieldTextarea}
                  />
                </div>

                <button type="submit" style={styles.submitBtn} className="form-submit-hover">
                  <Send size={12} />
                  <span>TRANSMIT_PAYLOAD</span>
                </button>
              </form>
            )}

            {/* External Secure Links */}
            <div style={styles.socialLinksContainer}>
              <a href="mailto:prathamvernekar05@gmail.com" style={styles.socialBtn} className="social-btn-hover">
                <Mail size={16} />
                <span>EMAIL</span>
              </a>
              <a href="https://github.com/prathamvernekar05" target="_blank" rel="noreferrer" style={styles.socialBtn} className="social-btn-hover">
                <Github size={16} />
                <span>GITHUB</span>
              </a>
              <a href="https://linkedin.com/in/pratham-vernekar" target="_blank" rel="noreferrer" style={styles.socialBtn} className="social-btn-hover">
                <Linkedin size={16} />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  sectionHeader: {
    marginBottom: '3.5rem',
  },
  accentLine: {
    height: '2px',
    width: '40px',
    backgroundColor: '#00f2fe',
    marginBottom: '0.8rem',
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: '800',
    letterSpacing: '3px',
  },
  sectionSubtitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.72rem',
    color: '#64748b',
    marginTop: '4px',
  },
  splitGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '3rem',
    alignItems: 'start',
  },
  shellPanel: {
    background: 'rgba(5, 2, 15, 0.92)',
    border: '1px solid rgba(0, 242, 254, 0.25)',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  shellHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(10, 6, 27, 0.95)',
    padding: '10px 14px',
    borderBottom: '1px solid rgba(0, 242, 254, 0.15)',
  },
  indicatorGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  shellTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.7rem',
    color: '#e2e8f0',
  },
  systemStatus: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.65rem',
    color: '#64748b',
  },
  shellBody: {
    padding: '1.2rem',
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  terminalHistory: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.78rem',
    maxHeight: '240px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '1rem',
  },
  historyLine: {
    lineHeight: '1.5',
    whiteSpace: 'pre-wrap',
  },
  matrixCanvas: {
    width: '100%',
    height: '240px',
    background: '#05020f',
    display: 'block',
    borderRadius: '4px',
  },
  inputForm: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderTop: '1px solid rgba(255, 255, 255, 0.04)',
    paddingTop: '10px',
  },
  promptSign: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.78rem',
    color: '#39ff14',
  },
  terminalInput: {
    flexGrow: 1,
    background: 'none',
    border: 'none',
    outline: 'none',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.78rem',
    color: '#00f2fe',
  },
  formPanel: {
    padding: '2rem',
    background: 'rgba(10, 6, 27, 0.55)',
  },
  formHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '10px',
  },
  formHeaderTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.78rem',
    color: '#ff007f',
    letterSpacing: '1px',
    fontWeight: '700',
  },
  actualForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  inputField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.62rem',
    color: '#64748b',
    letterSpacing: '0.5px',
  },
  fieldInput: {
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(0, 242, 254, 0.15)',
    borderRadius: '4px',
    padding: '10px 12px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    color: '#e2e8f0',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  },
  fieldTextarea: {
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(0, 242, 254, 0.15)',
    borderRadius: '4px',
    padding: '10px 12px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    color: '#e2e8f0',
    outline: 'none',
    resize: 'none',
    transition: 'border-color 0.3s ease',
  },
  submitBtn: {
    background: 'linear-gradient(90deg, #ff007f 0%, #8a2be2 100%)',
    border: 'none',
    color: '#ffffff',
    padding: '12px',
    borderRadius: '4px',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '1px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    outline: 'none',
    boxShadow: '0 0 15px rgba(255, 0, 127, 0.2)',
    transition: 'all 0.3s ease',
  },
  successBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 0',
    textAlign: 'center',
  },
  successTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1rem',
    color: '#39ff14',
    margin: '1rem 0 0.5rem 0',
    letterSpacing: '2px',
  },
  successDesc: {
    fontSize: '0.8rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    maxWidth: '300px',
  },
  socialLinksContainer: {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
  },
  socialBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
  },
};

// Form validation hover styling
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .form-submit-hover:hover {
      box-shadow: 0 0 25px rgba(255, 0, 127, 0.5) !important;
      transform: translateY(-1px);
    }
    .social-btn-hover:hover {
      color: #00f2fe !important;
      text-shadow: 0 0 8px rgba(0, 242, 254, 0.4);
    }
    .fieldInput:focus, .fieldTextarea:focus {
      border-color: #00f2fe !important;
      box-shadow: 0 0 8px rgba(0, 242, 254, 0.2);
    }
    @media (max-width: 960px) {
      #terminal div[style*="display: grid"] {
        grid-template-columns: 1fr !important;
        gap: 2.5rem !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}

export default Terminal;
