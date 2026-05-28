import React, { useEffect, useRef } from 'react';
import { Calendar, GraduationCap, Briefcase, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Timeline = () => {
  const containerRef = useRef(null);
  const traceRef = useRef(null);

  // GSAP scroll trigger for circuit trace filling and node activation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the trace height down the page
      gsap.fromTo(
        traceRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: true,
          },
        }
      );

      // Fade-in each timeline card organically as they are approached
      gsap.fromTo(
        '.timeline-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const timelineItems = [
    {
      id: 1,
      type: "experience",
      title: "Data Annotator Intern",
      location: "BHATIYANI ASTUTE INTELLIGENCE",
      period: "OCT 2025 - MAR 2026",
      desc: "Building high-performance annotation pipelines that improve machine learning dataset consistency and preprocessing quality for computer vision and NLP model training. Supporting model testing and performance optimization workflows.",
      icon: <Briefcase size={16} style={{ color: '#00f2fe' }} />,
      glowColor: '#00f2fe'
    },
    {
      id: 2,
      type: "experience",
      title: "Cyber Security Intern",
      location: "CENTRE OF INNOVATION AND ENTREPRENEURSHIP",
      period: "JUN 2024 - AUG 2024",
      desc: "Gained hands-on exposure to network security protocols, secure cloud infrastructure layouts, and resilient microservice architectures.",
      icon: <Briefcase size={16} style={{ color: '#8a2be2' }} />,
      glowColor: '#8a2be2'
    },
    {
      id: 3,
      type: "education",
      title: "B.Tech (Hons.) Computer Science & Engineering",
      location: "RV UNIVERSITY, BENGALURU",
      period: "2023 - 2027 [GPA: 7.96]",
      desc: "Focused on low-level computing architectures, advanced machine learning paradigms, cloud architectures, and data engineering.",
      icon: <GraduationCap size={16} style={{ color: '#ff007f' }} />,
      glowColor: '#ff007f'
    },
    {
      id: 4,
      type: "education",
      title: "Pre-University College (PUC)",
      location: "EXPERT PU COLLEGE, MANGALURU",
      period: "2021 - 2023",
      desc: "Completed high-scoring pre-university board curriculum with a deep focus on Physics, Chemistry, Mathematics, and Computer Science foundations.",
      icon: <GraduationCap size={16} style={{ color: '#39ff14' }} />,
      glowColor: '#39ff14'
    },
    {
      id: 5,
      type: "education",
      title: "Secondary School (10th Standard)",
      location: "RASHTROTTHANA VIDYA KENDRA, DHARWAD",
      period: "COMPLETED: 2021",
      desc: "Completed secondary education under robust academic training, building active early logical and algorithmic foundations.",
      icon: <GraduationCap size={16} style={{ color: '#00f2fe' }} />,
      glowColor: '#00f2fe'
    }
  ];

  return (
    <section id="timeline" ref={containerRef} className="section">
      <div className="container">
        <div style={styles.sectionHeader}>
          <div style={styles.accentLine}></div>
          <h2 style={styles.sectionTitle} className="glow-text">04 // ACADEMIC_TRAIL</h2>
          <p style={styles.sectionSubtitle}>CHRONOLOGY OF SYSTEM ITERATIONS</p>
        </div>

        <div className="timeline-container" style={styles.timelineWrapper}>
          {/* Main glowing circuit track base */}
          <div style={styles.timelineBaseLine}></div>
          
          {/* Filled glowing track driven by GSAP */}
          <div 
            ref={traceRef} 
            style={styles.timelineTraceFill}
          ></div>

          <div style={styles.nodesList}>
            {timelineItems.map((item) => (
              <div 
                key={item.id} 
                className="timeline-card" 
                style={styles.cardContainer}
              >
                {/* Connector circuit nodes */}
                <div style={{ ...styles.nodeIndicator, boxShadow: `0 0 10px ${item.glowColor}`, border: `1px solid ${item.glowColor}` }}>
                  <div style={{ ...styles.nodeCore, backgroundColor: item.glowColor }}></div>
                </div>

                {/* Event Card */}
                <div className="glass-panel" style={styles.eventCard}>
                  <div style={styles.cardHeader}>
                    <div style={styles.iconWrapper}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 style={styles.cardTitle}>{item.title}</h3>
                      <span style={styles.cardLocation}>{item.location}</span>
                    </div>
                  </div>
                  
                  <div style={styles.periodRow}>
                    <Calendar size={12} style={{ color: '#64748b' }} />
                    <span style={styles.periodText}>{item.period}</span>
                  </div>

                  <p style={styles.cardDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  sectionHeader: {
    marginBottom: '4rem',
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
  timelineWrapper: {
    position: 'relative',
    paddingLeft: '2.5rem',
  },
  timelineBaseLine: {
    position: 'absolute',
    left: '8px',
    top: 0,
    bottom: 0,
    width: '2px',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  timelineTraceFill: {
    position: 'absolute',
    left: '8px',
    top: 0,
    bottom: 0,
    width: '2px',
    backgroundColor: '#00f2fe',
    transformOrigin: 'top',
    boxShadow: '0 0 8px rgba(0, 242, 254, 0.8)',
    zIndex: 2,
  },
  nodesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3rem',
  },
  cardContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'start',
  },
  nodeIndicator: {
    position: 'absolute',
    left: '-40px', // Center with track line (which is at left: 8px)
    top: '24px',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#03000b',
    zIndex: 5,
  },
  nodeCore: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  eventCard: {
    width: '100%',
    maxWidth: '800px',
    padding: '1.8rem',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '0.8rem',
  },
  iconWrapper: {
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.92rem',
    fontWeight: '700',
    color: '#e2e8f0',
  },
  cardLocation: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.62rem',
    color: '#64748b',
    letterSpacing: '0.5px',
    display: 'block',
    marginTop: '2px',
  },
  periodRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '1rem',
  },
  periodText: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    color: '#00f2fe',
    fontWeight: '600',
  },
  cardDesc: {
    fontSize: '0.82rem',
    color: '#94a3b8',
    lineHeight: '1.7',
  },
};

export default Timeline;
