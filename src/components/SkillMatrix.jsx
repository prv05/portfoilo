import React, { useEffect, useRef, useState } from 'react';
import { 
  Cpu, Terminal, Database, Code, Cloud, 
  GitBranch, Layers, Play, Settings, 
  ChevronRight, Activity, Terminal as ShellIcon 
} from 'lucide-react';

const Github = ({ size = 15, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const skillsData = [
  { name: "C", category: "Core", icon: Code, level: 85, desc: "System levels, memory safety and compiler optimizations." },
  { name: "C++", category: "Core", icon: Code, level: 88, desc: "High-performance algorithms, memory alignment and design patterns." },
  { name: "Python", category: "Core", icon: Code, level: 95, desc: "Primary engine for model pipelines, mathematical computing, and APIs." },
  { name: "Java", category: "Core", icon: Code, level: 82, desc: "Object-oriented architectures and enterprise server patterns." },
  { name: "AWS", category: "Cloud & DevOps", icon: Cloud, level: 88, desc: "EC2 architectures, S3 serverless clusters, and IAM configurations." },
  { name: "GCP", category: "Cloud & DevOps", icon: Cloud, level: 84, desc: "Google Compute Engine clusters, BigQuery and cloud deployments." },
  { name: "Linux", category: "Cloud & DevOps", icon: Terminal, level: 90, desc: "POSIX shells, secure SSH tunnels and system daemon setups." },
  { name: "Git", category: "Cloud & DevOps", icon: GitBranch, level: 92, desc: "Version branch controls, secure rebasing, and branch hooks." },
  { name: "GitHub", category: "Cloud & DevOps", icon: Github, level: 94, desc: "Secure repositories, repository rules and developer permissions." },
  { name: "CI/CD", category: "Cloud & DevOps", icon: Settings, level: 86, desc: "Automated pipelines, Docker registries, and live servers." },
  { name: "Docker", category: "Cloud & DevOps", icon: Layers, level: 88, desc: "Isolated micro-container sandboxes and image registries." },
  { name: "React", category: "Web Systems", icon: Layers, level: 94, desc: "Component-driven virtual DOM rendering and custom hooks." },
  { name: "Node.js", category: "Web Systems", icon: Cpu, level: 90, desc: "Asynchronous backend loops and high-throughput servers." },
  { name: "Express", category: "Web Systems", icon: Layers, level: 92, desc: "Restful routing architectures and secure server layers." },
  { name: "MySQL", category: "Databases", icon: Database, level: 86, desc: "Structured SQL relational queries, indexing, and ACID constraints." },
  { name: "MongoDB", category: "Databases", icon: Database, level: 90, desc: "NoSQL document collections, aggregation filters, and indices." },
  { name: "Flask", category: "Web Systems", icon: Layers, level: 88, desc: "Micro-service API structures, WSGI routing, and database bridges." },
  { name: "RAG", category: "AI & Data Science", icon: Cpu, level: 90, desc: "Retrieval-Augmented Generation, vector lookups, and context filters." },
  { name: "NLP", category: "AI & Data Science", icon: Cpu, level: 92, desc: "Natural Language Processing, text models, token parsing." },
  { name: "LangChain", category: "AI & Data Science", icon: Cpu, level: 88, desc: "Model prompt chain orchestrations, agents, and custom tools." },
  { name: "Computer Vision", category: "AI & Data Science", icon: Play, level: 90, desc: "OpenCV operations, image parsing filters, and CNN architectures." },
  { name: "PyTorch", category: "AI & Data Science", icon: Cpu, level: 92, desc: "Tensor networks, gradient optimizations, and deep models." },
  { name: "NumPy", category: "AI & Data Science", icon: Cpu, level: 94, desc: "Vector computations, linear algebra matrices, and mathematical loops." },
];

const SkillMatrix = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter skills based on chosen category
  const filteredSkills = activeCategory === "All" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  // HTML5 Background Canvas Animation: Neon Circuit Board
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = containerRef.current.offsetWidth || 500;
    let height = canvas.height = containerRef.current.offsetHeight || 500;

    // Electron paths (circuits)
    const lines = [];
    const numLines = 14;

    for (let i = 0; i < numLines; i++) {
      lines.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        history: [],
        length: 20 + Math.random() * 30,
        color: i % 2 === 0 ? 'rgba(0, 242, 254, 0.45)' : 'rgba(255, 0, 127, 0.45)',
      });
    }

    let animationFrameId;
    const animate = () => {
      ctx.fillStyle = 'rgba(4, 2, 10, 0.2)'; // trail effect
      ctx.fillRect(0, 0, width, height);

      lines.forEach((line) => {
        line.history.push({ x: line.x, y: line.y });
        if (line.history.length > line.length) {
          line.history.shift();
        }

        // Draw circuit connections
        ctx.beginPath();
        if (line.history.length > 0) {
          ctx.moveTo(line.history[0].x, line.history[0].y);
          for (let i = 1; i < line.history.length; i++) {
            ctx.lineTo(line.history[i].x, line.history[i].y);
          }
        }
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Draw glowing electron head
        ctx.beginPath();
        ctx.arc(line.x, line.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = line.color === 'rgba(0, 242, 254, 0.45)' ? '#00f2fe' : '#ff007f';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Move electron
        line.x += line.vx;
        line.y += line.vy;

        // Bounce boundaries
        if (line.x < 0 || line.x > width) line.vx *= -1;
        if (line.y < 0 || line.y > height) line.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (canvas && containerRef.current) {
        width = canvas.width = containerRef.current.offsetWidth || 500;
        height = canvas.height = containerRef.current.offsetHeight || 500;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const categories = ["All", "AI & Data Science", "Cloud & DevOps", "Web Systems", "Databases"];

  return (
    <div ref={containerRef} style={styles.dashboardContainer} className="glass-panel skill-matrix-dashboard">
      {/* HTML5 Circuitry Background Canvas */}
      <canvas ref={canvasRef} style={styles.circuitCanvas} />

      {/* Futuristic Cockpit Header */}
      <div style={styles.dashboardHeader}>
        <div style={styles.pulseContainer}>
          <div style={styles.pulseDot}></div>
        </div>
        <span style={styles.panelTitle}>SYS_QUANTUM_SKILL_MATRIX // INTERACTIVE_NEURAL_DECK</span>
        <div style={styles.activeBadge}>GRID_ACTIVE</div>
      </div>

      {/* Dynamic Filter Deck */}
      <div style={styles.filterDeck}>
        {categories.map((cat) => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            style={{
              ...styles.filterBtn,
              borderColor: activeCategory === cat ? '#00f2fe' : 'rgba(0, 242, 254, 0.1)',
              background: activeCategory === cat ? 'rgba(0, 242, 254, 0.12)' : 'rgba(255, 255, 255, 0.02)',
              color: activeCategory === cat ? '#00f2fe' : '#94a3b8',
            }}
            className="hover-filter-btn"
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Skill Grid Container */}
      <div style={styles.scrollGridContainer}>
        <div style={styles.skillGrid}>
          {filteredSkills.map((skill) => {
            const IconComponent = skill.icon;
            const isHovered = hoveredSkill === skill;
            return (
              <div 
                key={skill.name}
                style={{
                  ...styles.skillCard,
                  borderColor: isHovered ? '#00f2fe' : 'rgba(0, 242, 254, 0.15)',
                  boxShadow: isHovered ? '0 0 20px rgba(0, 242, 254, 0.3)' : 'none',
                  transform: isHovered ? 'translateY(-4px) scale(1.03)' : 'translateY(0) scale(1)',
                }}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                className="hover-skill-card"
              >
                <div style={styles.cardGlowOverlay}></div>
                <div style={styles.cardHeader}>
                  <div style={{
                    ...styles.iconBox,
                    background: isHovered ? 'rgba(0, 242, 254, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    color: isHovered ? '#00f2fe' : '#e2e8f0',
                  }}>
                    <IconComponent size={15} />
                  </div>
                  <span style={styles.skillCardTitle}>{skill.name}</span>
                </div>
                {/* Micro Scanline laser overlay when hovered */}
                {isHovered && <div style={styles.laserScanline}></div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Real-Time Telemetry Diagnostic Terminal Card */}
      <div style={styles.telemetryTerminal}>
        <div style={styles.terminalTitleBar}>
          <ShellIcon size={12} style={{ color: '#00f2fe' }} />
          <span>REALTIME_SYSTEM_TELEMETRY_LOGS</span>
          <Activity size={12} className="pulse-alert" style={{ color: hoveredSkill ? '#ff007f' : '#64748b', marginLeft: 'auto' }} />
        </div>
        <div style={styles.terminalBody}>
          {hoveredSkill ? (
            <div style={styles.terminalContent} className="fade-in-diag">
              <div style={styles.logLine}>
                <span style={styles.logPrompt}>[SYS_LOAD]:</span> <span>{hoveredSkill.name.toUpperCase()} MODULE DETECTED</span>
              </div>
              <div style={styles.logLine}>
                <span style={styles.logPrompt}>[CATEGORY]:</span> <span style={{ color: '#ff007f' }}>{hoveredSkill.category.toUpperCase()}</span>
              </div>
              <div style={styles.logLine}>
                <span style={styles.logPrompt}>[CAPABILITY]:</span> <span>{hoveredSkill.desc}</span>
              </div>
              <div style={styles.logLine}>
                <span style={styles.logPrompt}>[COMPETENCY]:</span>
                <div style={styles.terminalBarBg}>
                  <div style={{ ...styles.terminalBarFill, width: `${hoveredSkill.level}%` }}></div>
                </div>
                <span style={{ color: '#00f2fe', marginLeft: '6px', fontWeight: 'bold' }}>{hoveredSkill.level}%</span>
              </div>
            </div>
          ) : (
            <div style={styles.terminalIdleText}>
              &gt; STANDBY MODE // PULSING ELECTRONIC PATHWAYS SECURE<br />
              &gt; HOVER OVER ANY QUANTUM NODE CHIP TO STREAM TECHNICAL DIAGNOSTICS...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    width: '92%',
    maxWidth: '430px',
    margin: '0 auto',
    minHeight: '430px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    background: 'rgba(5, 2, 15, 0.85)',
    border: '1px solid rgba(0, 242, 254, 0.2)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
    zIndex: 5,
  },
  circuitCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    opacity: 0.28,
  },
  dashboardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'rgba(10, 6, 27, 0.75)',
    padding: '10px 14px',
    borderBottom: '1px solid rgba(0, 242, 254, 0.12)',
    zIndex: 10,
  },
  pulseContainer: {
    width: '16px',
    height: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#00f2fe',
    boxShadow: '0 0 10px #00f2fe',
    animation: 'pulse-glow 1.5s infinite ease-in-out',
  },
  panelTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.7rem',
    color: '#00f2fe',
    letterSpacing: '1px',
    fontWeight: 'bold',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
    whiteSpace: 'normal',
  },
  activeBadge: {
    marginLeft: 'auto',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.62rem',
    background: 'rgba(0, 242, 254, 0.1)',
    border: '1px solid rgba(0, 242, 254, 0.3)',
    color: '#00f2fe',
    padding: '3px 8px',
    borderRadius: '3px',
    letterSpacing: '1px',
  },
  filterDeck: {
    display: 'flex',
    gap: '8px',
    padding: '10px 14px',
    overflowX: 'auto',
    background: 'rgba(4, 2, 10, 0.5)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    zIndex: 10,
  },
  filterBtn: {
    padding: '5px 10px',
    borderRadius: '4px',
    border: '1px solid',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.62rem',
    fontWeight: '600',
    letterSpacing: '1px',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    whiteSpace: 'nowrap',
    outline: 'none',
  },
  scrollGridContainer: {
    flex: 1,
    padding: '16px 14px',
    overflowY: 'auto',
    maxHeight: '235px',
    zIndex: 10,
  },
  skillGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))',
    gap: '10px',
  },
  skillCard: {
    position: 'relative',
    background: 'rgba(255, 255, 255, 0.02)',
    backdropFilter: 'blur(10px)',
    border: '1px solid',
    borderRadius: '6px',
    padding: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  cardGlowOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle at 50% 0%, rgba(0, 242, 254, 0.05), transparent 70%)',
    pointerEvents: 'none',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  iconBox: {
    width: '28px',
    height: '28px',
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  skillCardTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.72rem',
    fontWeight: '700',
    color: '#e2e8f0',
    letterSpacing: '0.5px',
  },
  laserScanline: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '2px',
    background: '#00f2fe',
    boxShadow: '0 0 10px #00f2fe',
    animation: 'scan-anim 1.8s infinite linear',
  },
  telemetryTerminal: {
    background: 'rgba(3, 1, 8, 0.95)',
    borderTop: '1px solid rgba(0, 242, 254, 0.15)',
    padding: '10px 14px',
    fontFamily: "'Fira Code', monospace",
    minHeight: '110px',
    zIndex: 10,
  },
  terminalTitleBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.62rem',
    color: '#94a3b8',
    letterSpacing: '1px',
    marginBottom: '8px',
  },
  terminalBody: {
    fontSize: '0.72rem',
    lineHeight: '1.5',
    color: '#94a3b8',
  },
  terminalIdleText: {
    color: '#64748b',
  },
  terminalContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  logLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    wordBreak: 'break-all',
  },
  logPrompt: {
    color: '#00f2fe',
    fontWeight: 'bold',
  },
  terminalBarBg: {
    width: '100px',
    height: '6px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '3px',
    overflow: 'hidden',
    display: 'inline-block',
  },
  terminalBarFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #ff007f, #00f2fe)',
    boxShadow: '0 0 8px #00f2fe',
  },
};

// Inject custom utility styles and hover effect styles
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .hover-filter-btn:hover {
      background: rgba(0, 242, 254, 0.08) !important;
      border-color: rgba(0, 242, 254, 0.3) !important;
      color: #00f2fe !important;
      transform: translateY(-1px);
    }
    
    .hover-skill-card:hover {
      background: rgba(0, 242, 254, 0.04) !important;
    }

    @keyframes pulse-glow {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.2); opacity: 0.6; }
    }

    @keyframes pulse-diag-alert {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }

    .pulse-alert {
      animation: pulse-diag-alert 1.2s infinite ease-in-out;
    }

    .fade-in-diag {
      animation: fade-in-anim 0.25s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
    }

    @keyframes fade-in-anim {
      from { opacity: 0; transform: translateY(2px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(styleEl);
}

export default SkillMatrix;
