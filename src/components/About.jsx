import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Binary, Network, Brain } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SkillMatrix from './SkillMatrix';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  // Skill meters scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-progress-bar',
        { width: '0%' },
        {
          width: (i, el) => el.getAttribute('data-percent') + '%',
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-wrapper',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const coreCS = [
    {
      title: "AI/ML Engineering",
      icon: <Brain size={24} style={{ color: '#39ff14' }} />,
      desc: "Designing and training Convolutional Neural Networks (CNNs) and Computer Vision pipelines using TensorFlow and OpenCV to automate visual processing tasks.",
      tags: ["TensorFlow", "OpenCV", "Python", "Scikit-Learn", "Keras"]
    },
    {
      title: "Cloud & Backend Systems",
      icon: <Cpu size={24} style={{ color: '#00f2fe' }} />,
      desc: "Building responsive RESTful microservices and robust server architectures with Flask and Node.js, deployed on AWS with solid load handling.",
      tags: ["Flask", "Node.js", "AWS (EC2/S3)", "Express", "Nginx"]
    },
    {
      title: "Programming Foundations",
      icon: <Binary size={24} style={{ color: '#8a2be2' }} />,
      desc: "Developing high-efficiency backend code, design patterns, and multithreaded workflows in Java, Python, and C to solve intricate technical bottlenecks.",
      tags: ["Java", "Python", "C/C++", "OOP", "Data Structures"]
    },
    {
      title: "Data & Modern Databases",
      icon: <Network size={24} style={{ color: '#ff007f' }} />,
      desc: "Structuring data ingestion pipelines, relational databases, and NoSQL models with MongoDB and SQL to guarantee high throughput and query speed.",
      tags: ["MongoDB", "MySQL", "SQL", "ETL Pipelines", "Data Schema"]
    }
  ];

  return (
    <section id="about" ref={containerRef} className="section" style={styles.sectionOverride}>
      <div className="container">
        <div style={styles.sectionHeader}>
          <div style={styles.accentLine}></div>
          <h2 style={styles.sectionTitle} className="glow-text">02 // CORE_COMPETENCY</h2>
          <p style={styles.sectionSubtitle}>CS FOUNDATIONS &amp; QA SYSTEMS CAPABILITIES</p>
        </div>

        <div style={styles.layoutGrid} className="about-layout-grid">
          {/* Left panel: Skill Cards */}
          <div style={styles.cardGrid} className="about-card-grid">
            {coreCS.map((item, idx) => (
              <div 
                key={idx} 
                className="glass-panel" 
                style={styles.card}
              >
                <div style={styles.cardIconHeader}>
                  {item.icon}
                  <h3 style={styles.cardTitle}>{item.title}</h3>
                </div>
                <p style={styles.cardDesc}>{item.desc}</p>
                <div style={styles.tagGroup}>
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right panel: Active diagnostics and skill bars */}
          <div style={styles.metricsWrapper} className="skills-wrapper">
            <SkillMatrix />

            {/* Technical progress bars */}
            <div style={styles.skillsContainer}>
              <h3 style={styles.skillsTitle}>QUANTITATIVE_COMPETENCY_MAPPING</h3>
              
              <div style={styles.skillRow}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>PROGRAMMING LANGUAGES [JAVA/PYTHON/C]</span>
                  <span style={{ ...styles.skillValue, color: '#00f2fe' }}>92%</span>
                </div>
                <div style={styles.barBg}>
                  <div 
                    className="skill-progress-bar" 
                    data-percent="92" 
                    style={{ ...styles.barFill, background: 'linear-gradient(90deg, #8a2be2, #00f2fe)' }}
                  ></div>
                </div>
              </div>

              <div style={styles.skillRow}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>AI/ML &amp; COMPUTER VISION</span>
                  <span style={{ ...styles.skillValue, color: '#39ff14' }}>90%</span>
                </div>
                <div style={styles.barBg}>
                  <div 
                    className="skill-progress-bar" 
                    data-percent="90" 
                    style={{ ...styles.barFill, background: 'linear-gradient(90deg, #8a2be2, #39ff14)' }}
                  ></div>
                </div>
              </div>

              <div style={styles.skillRow}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>CLOUD DEPLOYMENT &amp; BACKEND [AWS/FLASK/NODE.js]</span>
                  <span style={{ ...styles.skillValue, color: '#ff007f' }}>88%</span>
                </div>
                <div style={styles.barBg}>
                  <div 
                    className="skill-progress-bar" 
                    data-percent="88" 
                    style={{ ...styles.barFill, background: 'linear-gradient(90deg, #8a2be2, #ff007f)' }}
                  ></div>
                </div>
              </div>

              <div style={styles.skillRow}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillName}>DATA ENGINEERING &amp; PIPELINES</span>
                  <span style={{ ...styles.skillValue, color: '#8a2be2' }}>85%</span>
                </div>
                <div style={styles.barBg}>
                  <div 
                    className="skill-progress-bar" 
                    data-percent="85" 
                    style={{ ...styles.barFill, background: 'linear-gradient(90deg, #8a2be2, #8a2be2)' }}
                  ></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  sectionOverride: {
    scrollMarginTop: '100px', // Prevents fixed header clipping when clicking navbar links
  },
  sectionHeader: {
    marginBottom: '3rem',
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
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  sectionSubtitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.72rem',
    color: '#64748b',
    marginTop: '4px',
    overflowWrap: 'break-word',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '3rem',
    alignItems: 'start',
    minWidth: 0,
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    minWidth: 0,
  },
  card: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '210px',
    minWidth: 0,
    overflow: 'hidden',
    background: 'rgba(10, 6, 27, 0.95)',
  },
  cardIconHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    marginBottom: '0.8rem',
    flexWrap: 'wrap',
  },
  cardTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#e2e8f0',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
    lineHeight: '1.3',
  },
  cardDesc: {
    fontSize: '0.8rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    flexGrow: 1,
    marginBottom: '1rem',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  tagGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    overflowX: 'hidden',
  },
  metricsWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  skillsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  skillsTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.8rem',
    color: '#94a3b8',
    letterSpacing: '1.5px',
    marginBottom: '4px',
  },
  skillRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  skillHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.72rem',
  },
  skillName: {
    color: '#e2e8f0',
  },
  skillValue: {
    fontWeight: '700',
  },
  barBg: {
    height: '5px',
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    width: '0%', // Animated dynamically
    borderRadius: '3px',
    boxShadow: '0 0 10px rgba(0, 242, 254, 0.2)',
  },
  tabContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '12px',
    borderBottom: '1px solid rgba(138, 43, 226, 0.12)',
    paddingBottom: '2px',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.7rem',
    fontWeight: '700',
    padding: '6px 12px',
    cursor: 'pointer',
    letterSpacing: '1px',
    transition: 'all 0.25s ease',
  },
  sphereWrapper: {
    overflow: 'hidden',
    border: '1px solid rgba(138, 43, 226, 0.25)',
    boxShadow: '0 8px 32px 0 rgba(138, 43, 226, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    height: '420px',
    background: 'rgba(10, 6, 27, 0.95)',
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(10, 6, 27, 0.8)',
    padding: '8px 14px',
    borderBottom: '1px solid rgba(138, 43, 226, 0.15)',
    gap: '10px',
  },
  pulseContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#00f2fe',
    boxShadow: '0 0 8px #00f2fe',
    animation: 'pulse 2s infinite',
  },
  panelTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.65rem',
    color: '#8a2be2',
    letterSpacing: '0.5px',
    flexGrow: 1,
  },
  activeBadge: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.6rem',
    padding: '2px 6px',
    borderRadius: '4px',
    background: 'rgba(0, 242, 254, 0.12)',
    border: '1px solid rgba(0, 242, 254, 0.3)',
    color: '#00f2fe',
  },
};


// Embed media queries style overrides
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    /* About section — layout grid collapses at tablet */
    @media (max-width: 960px) {
      #about .container {
        overflow-x: hidden !important;
      }
      .about-layout-grid {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
        min-width: 0 !important;
      }
    }
    /* Card grid collapses to 1 col on mobile */
    @media (max-width: 640px) {
      #about {
        overflow-x: hidden !important;
      }
      .about-card-grid {
        grid-template-columns: 1fr !important;
        gap: 1rem !important;
      }
      #about div[style*="padding: 1.5rem"] {
        padding: 1rem !important;
      }
      #about h2 {
        font-size: 1.15rem !important;
        letter-spacing: 1px !important;
        word-break: break-word !important;
      }
      #about p.section-subtitle {
        font-size: 0.65rem !important;
        word-break: break-word !important;
        white-space: normal !important;
      }
      #about h3 {
        font-size: 0.75rem !important;
        word-break: break-word !important;
      }
      #about p {
        font-size: 0.78rem !important;
      }
      .tech-tag {
        font-size: 0.68rem !important;
        padding: 3px 7px !important;
        word-break: break-word !important;
      }
      /* Prevent skill matrix title from overflowing */
      .skills-wrapper div[style*="fontSize: 0.7rem"] {
        font-size: 0.55rem !important;
        word-break: break-word !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}

export default About;
