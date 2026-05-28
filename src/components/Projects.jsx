import React, { useRef, useState } from 'react';
import { ExternalLink, Code, Network, Layers, Sparkles } from 'lucide-react';

const Github = ({ size = 14, ...props }) => (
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

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "AI Resume Builder",
      subtitle: "FULL-STACK SAAS PLATFORM",
      desc: "Developed a scalable SaaS platform integrating generative AI APIs for dynamic, ATS-optimized resume creation. Designed RESTful backends with custom authentication, low-latency PDF compilation, and modular structures.",
      tech: ["Node.js", "Express.js", "MongoDB", "Generative AI", "REST APIs"],
      github: "https://github.com/prv05/AI-Powered-Resume-Builder",
      demo: "https://github.com/prv05/AI-Powered-Resume-Builder",
      icon: <Layers size={20} style={{ color: '#00f2fe' }} />,
      glowColor: 'rgba(0, 242, 254, 0.4)',
      metrics: { complexity: "O(N) PDF Build", memory: "Stateless Cloud", operations: "ATS Optimized" }
    },
    {
      id: 2,
      title: "SkillSpeak AI",
      subtitle: "REAL-TIME INTERVIEW SYSTEM",
      desc: "Built an AI-powered voice and text interview platform with dynamic question generation and response evaluations. Programmed high-concurrency Flask backends with structured feedback engines.",
      tech: ["Python", "Flask", "LLM Integration", "Speech Processing"],
      github: "https://github.com/prv05/SkillspeakAI",
      demo: "https://github.com/prv05/SkillspeakAI",
      icon: <Network size={20} style={{ color: '#8a2be2' }} />,
      glowColor: 'rgba(138, 43, 226, 0.4)',
      metrics: { complexity: "Real-time Feedback", memory: "Pipeline Cache", operations: "LLM Streaming" }
    },
    {
      id: 3,
      title: "Emojify Engine",
      subtitle: "COMPUTER VISION EMOTION DETECTION",
      desc: "Designed and trained Convolutional Neural Network (CNN) classifiers for real-time facial expression analysis. Benchmarked CNN and SE-CNN hybrid models on the FER2013 dataset.",
      tech: ["TensorFlow", "OpenCV", "CNN", "Dataset Preprocessing"],
      github: "https://github.com/nghn0/Emojify",
      demo: "https://github.com/nghn0/Emojify",
      icon: <Sparkles size={20} style={{ color: '#ff007f' }} />,
      glowColor: 'rgba(255, 0, 127, 0.4)',
      metrics: { complexity: "Inference < 15ms", memory: "GPU Accelerated", operations: "60 FPS Stream" }
    },
    {
      id: 4,
      title: "Hospital Management Core",
      subtitle: "OCR AUTOMATED DOCUMENT PARSING",
      desc: "Built an AI-assisted patient document parsing system integrating Optical Character Recognition (OCR) to dynamically extract structured medical metrics from scanned medical paper intakes.",
      tech: ["Python", "OCR Engines", "Data Workflows", "Dashboard Vis"],
      github: "https://github.com/prv05/Hospital-management-system",
      demo: "https://github.com/prv05/Hospital-management-system",
      icon: <Code size={20} style={{ color: '#39ff14' }} />,
      glowColor: 'rgba(57, 255, 20, 0.4)',
      metrics: { complexity: "O(Text Density)", memory: "Heap Allocated", operations: "Structured Extract" }
    },
    {
      id: 5,
      title: "Pathshala AI",
      subtitle: "AI MULTILINGUAL TUTOR PLATFORM",
      desc: "Architected a dynamic RAG educational platform supporting grade-specific curriculum mapping, secure prompt isolation pipelines, and highly robust database ingestion systems.",
      tech: ["Python", "Flask", "MongoDB", "RAG Pipeline", "Language API"],
      github: "https://github.com/prv05/PathShalaAI",
      demo: "https://github.com/prv05/PathShalaAI",
      icon: <Sparkles size={20} style={{ color: '#ffaa00' }} />,
      glowColor: 'rgba(255, 170, 0, 0.4)',
      metrics: { complexity: "Multilingual RAG", memory: "Metadata Schema", operations: "Grade 6-10" }
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div style={styles.sectionHeader}>
          <div style={styles.accentLine}></div>
          <h2 style={styles.sectionTitle} className="glow-text">03 // PROJECT_DECK</h2>
          <p style={styles.sectionSubtitle}>TECHNICAL SCHEMAS &amp; CODE ARCHITECTURES</p>
        </div>

        <div style={styles.projectList}>
          {projects.map((project) => (
            <TiltCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Sub-Component: 3D Tilt Card using high-performance React pointer tracking
const TiltCard = ({ project }) => {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'all 0.5s ease',
  });
  const [glowStyle, setGlowStyle] = useState({
    opacity: 0,
    transform: 'translate(-50%, -50%)',
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    // Get card bounding metrics
    const rect = card.getBoundingClientRect();
    
    // Width and height
    const w = rect.width;
    const h = rect.height;

    // Relative cursor coordinates from center of card
    const x = e.clientX - rect.left - w / 2;
    const y = e.clientY - rect.top - h / 2;

    // Calculate rotation angles (cap at max 12 degrees)
    const rotateY = (x / (w / 2)) * 12;
    const rotateX = -(y / (h / 2)) * 12;

    // Apply rotation
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'none', // Disable transition for raw interactive tracking
    });

    // Translate glowing lighting layer to cursor position
    const glowX = e.clientX - rect.left;
    const glowY = e.clientY - rect.top;
    
    setGlowStyle({
      opacity: 0.15,
      left: `${glowX}px`,
      top: `${glowY}px`,
      transform: 'translate(-50%, -50%)',
    });
  };

  const handleMouseLeave = () => {
    // Reset to flat default smoothly
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
    });
    
    setGlowStyle({
      opacity: 0,
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.5s ease',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel"
      style={{ ...styles.card, ...tiltStyle }}
    >
      {/* Light Reflection glow overlay */}
      <div style={{ ...styles.glowOverlay, ...glowStyle, background: `radial-gradient(circle, ${project.glowColor} 0%, transparent 60%)` }} />

      {/* Grid structure */}
      <div style={styles.cardLayout}>
        {/* Left Side: Detail column */}
        <div style={styles.mainInfo}>
          <div style={styles.headerRow}>
            {project.icon}
            <span style={styles.subtext}>{project.subtitle}</span>
          </div>

          <h3 style={styles.projectTitle}>{project.title}</h3>
          <p style={styles.projectDesc}>{project.desc}</p>

          <div style={styles.tagGroup}>
            {project.tech.map((t, idx) => (
              <span key={idx} className="tech-tag">{t}</span>
            ))}
          </div>

          <div style={styles.actionGroup}>
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer" 
              style={styles.actionLink}
              className="action-btn-hover"
            >
              <Github size={14} />
              <span>SOURCE_CODE</span>
            </a>
            <a 
              href={project.demo} 
              target="_blank" 
              rel="noreferrer" 
              style={styles.actionLink}
              className="action-btn-hover"
            >
              <ExternalLink size={14} />
              <span>LIVE_SANDBOX</span>
            </a>
          </div>
        </div>

        {/* Right Side: Architecture specifications (impresses tech experts) */}
        <div style={styles.metricsCol}>
          <div style={styles.metricsBox}>
            <div style={styles.metricsHeader}>
              <Code size={12} style={{ color: '#64748b' }} />
              <span style={styles.metricsTitle}>COMPUTATION_METRICS</span>
            </div>
            
            <div style={styles.metricRow}>
              <span style={styles.metricLabel}>COMPLEXITY:</span>
              <span style={styles.metricVal}>{project.metrics.complexity}</span>
            </div>
            <div style={styles.metricRow}>
              <span style={styles.metricLabel}>ALLOCATION:</span>
              <span style={styles.metricVal}>{project.metrics.memory}</span>
            </div>
            <div style={styles.metricRow}>
              <span style={styles.metricLabel}>THROUGHPUT:</span>
              <span style={styles.metricVal}>{project.metrics.operations || project.metrics.replication || project.metrics.frames}</span>
            </div>
          </div>

          {/* Architectural structural wiring decoration */}
          <div style={styles.decorationWiring}>
            <div style={styles.node}></div>
            <div style={styles.wire}></div>
            <div style={{ ...styles.node, backgroundColor: project.glowColor }}></div>
          </div>
        </div>
      </div>
    </div>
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
  projectList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  card: {
    position: 'relative',
    padding: '2.2rem',
    cursor: 'pointer',
    transformStyle: 'preserve-3d',
    overflow: 'hidden',
  },
  glowOverlay: {
    position: 'absolute',
    pointerEvents: 'none',
    width: '280px',
    height: '280px',
    zIndex: 1,
    mixBlendingMode: 'screen',
  },
  cardLayout: {
    display: 'grid',
    gridTemplateColumns: '1.4fr 0.6fr',
    gap: '2.5rem',
    position: 'relative',
    zIndex: 2,
  },
  mainInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '0.5rem',
  },
  subtext: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    color: '#94a3b8',
    letterSpacing: '1px',
  },
  projectTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.35rem',
    fontWeight: '800',
    color: '#e2e8f0',
    marginBottom: '1rem',
  },
  projectDesc: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    lineHeight: '1.7',
    marginBottom: '1.5rem',
  },
  tagGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '1.8rem',
  },
  actionGroup: {
    display: 'flex',
    gap: '1.2rem',
  },
  actionLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.72rem',
    fontWeight: '600',
    letterSpacing: '1px',
    transition: 'color 0.3s ease',
  },
  metricsCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  metricsBox: {
    background: 'rgba(0, 0, 0, 0.25)',
    border: '1px solid rgba(255, 255, 255, 0.03)',
    borderRadius: '6px',
    padding: '1.2rem',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.7rem',
  },
  metricsHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '8px',
    marginBottom: '10px',
  },
  metricsTitle: {
    color: '#64748b',
    fontWeight: '600',
  },
  metricRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px',
  },
  metricLabel: {
    color: '#475569',
  },
  metricVal: {
    color: '#00f2fe',
    fontWeight: '500',
  },
  decorationWiring: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    height: '40px',
    opacity: 0.3,
  },
  node: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#64748b',
  },
  wire: {
    height: '1px',
    width: '80px',
    backgroundColor: '#64748b',
  },
};

// Add card styling overlays
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .action-btn-hover:hover {
      color: #00f2fe !important;
      text-shadow: 0 0 5px rgba(0, 242, 254, 0.5);
    }
    
    @media (max-width: 850px) {
      #projects div[style*="grid-template-columns: 1.4fr 0.6fr"] {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important;
      }
      #projects div[style*="flex-direction: column; justify-content: space-between"] {
        display: none !important; /* Hide metric block on small screens to conserve readability */
      }
    }
  `;
  document.head.appendChild(styleEl);
}

export default Projects;
