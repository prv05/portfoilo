import React, { useEffect, useRef, useState } from 'react';

const SortingVisualizer = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  // Interactive states
  const [arraySize, setArraySize] = useState(30);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [algorithm, setAlgorithm] = useState('Bubble Sort'); // Default algorithm

  // Internal visualizer state ref to share with loop
  const stateRef = useRef({
    array: [],
    activeIndex1: -1,
    activeIndex2: -1,
    sortedIndices: new Set(),
    isSorted: false,
    comparisons: 0,
    swaps: 0,
    isRunning: false,
    delayMs: 60,
  });

  // Generate random array
  const generateArray = (size = arraySize) => {
    const newArray = [];
    for (let i = 0; i < size; i++) {
      newArray.push(Math.floor(Math.random() * 85) + 15); // min 15%, max 100%
    }
    
    stateRef.current = {
      array: newArray,
      activeIndex1: -1,
      activeIndex2: -1,
      sortedIndices: new Set(),
      isSorted: false,
      comparisons: 0,
      swaps: 0,
      isRunning: false,
      delayMs: stateRef.current.delayMs,
    };
    
    setComparisons(0);
    setSwaps(0);
    setIsRunning(false);
    draw();
  };

  // Draw array to canvas
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;

    const width = canvas.width = containerRef.current.offsetWidth;
    const height = canvas.height = 300;

    ctx.clearRect(0, 0, width, height);

    // Draw cyber grid background
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.04)';
    ctx.lineWidth = 1;
    const gridSize = 20;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Render bars
    const barSpacing = 4;
    const totalSpacingWidth = barSpacing * (state.array.length + 1);
    const barWidth = (width - totalSpacingWidth) / state.array.length;

    state.array.forEach((val, idx) => {
      const barHeight = (val / 100) * (height - 40);
      const x = barSpacing + idx * (barWidth + barSpacing);
      const y = height - barHeight;

      // Determine bar colors and glows
      let fillStyle = 'rgba(138, 43, 226, 0.45)'; // standard electric violet
      let strokeStyle = 'rgba(138, 43, 226, 0.8)';
      let glowColor = '';
      let glowBlur = 0;

      if (state.sortedIndices.has(idx) || state.isSorted) {
        // Sorted bars: vibrant electric green
        fillStyle = 'rgba(57, 255, 20, 0.55)';
        strokeStyle = '#39ff14';
        glowColor = '#39ff14';
        glowBlur = 10;
      } else if (idx === state.activeIndex1 || idx === state.activeIndex2) {
        // Active comparison bars: neon pink/cyan
        fillStyle = idx === state.activeIndex1 ? 'rgba(0, 242, 254, 0.85)' : 'rgba(255, 0, 127, 0.85)';
        strokeStyle = idx === state.activeIndex1 ? '#00f2fe' : '#ff007f';
        glowColor = idx === state.activeIndex1 ? '#00f2fe' : '#ff007f';
        glowBlur = 14;
      }

      ctx.save();
      
      // Glow settings
      if (glowBlur > 0) {
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = glowBlur;
      }

      // Draw glass bar container backdrop
      ctx.fillStyle = 'rgba(15, 10, 35, 0.3)';
      ctx.fillRect(x, 0, barWidth, height);

      // Draw main bar fill
      ctx.fillStyle = fillStyle;
      ctx.fillRect(x, y, barWidth, barHeight);

      // Draw glowing top border line
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + barWidth, y);
      ctx.stroke();

      ctx.restore();
    });
  };

  // Run bubble sort generator
  const runBubbleSort = async () => {
    if (stateRef.current.isRunning) return;
    stateRef.current.isRunning = true;
    setIsRunning(true);

    const state = stateRef.current;
    const n = state.array.length;
    let arr = [...state.array];

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!state.isRunning) return; // user cancelled or regenerated

        state.activeIndex1 = j;
        state.activeIndex2 = j + 1;
        state.comparisons++;
        setComparisons(state.comparisons);
        draw();

        await new Promise((resolve) => setTimeout(resolve, state.delayMs));

        if (arr[j] > arr[j + 1]) {
          // Swap
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          state.array = [...arr];
          state.swaps++;
          setSwaps(state.swaps);
          draw();
          await new Promise((resolve) => setTimeout(resolve, state.delayMs));
        }
      }
      state.sortedIndices.add(n - i - 1);
    }
    
    state.isSorted = true;
    state.activeIndex1 = -1;
    state.activeIndex2 = -1;
    setIsRunning(false);
    draw();
  };

  // Run sort trigger
  const triggerSort = () => {
    if (isRunning) return;
    runBubbleSort();
  };

  // Initialize and redraw on resizing
  useEffect(() => {
    generateArray();

    const handleResize = () => {
      draw();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      stateRef.current.isRunning = false; // stop any active async loops
    };
  }, [arraySize]);

  return (
    <div ref={containerRef} className="glass-panel" style={styles.visualizerPanel}>
      {/* HUD Header */}
      <div style={styles.panelHeader}>
        <div style={styles.pulseContainer}>
          <div style={styles.pulseDot}></div>
        </div>
        <span style={styles.panelTitle}>SYS_ALGORITHM_VISUALIZER // SORTING_COMPUTATION</span>
        <div style={styles.algoBadge}>{algorithm.toUpperCase()}</div>
      </div>

      {/* Render Canvas */}
      <div style={styles.canvasContainer}>
        <canvas ref={canvasRef} style={styles.visualizerCanvas} />
      </div>

      {/* Stats Board HUD */}
      <div style={styles.hudTerminal}>
        <div style={styles.statBox}>
          <span style={styles.statLabel}>COMPARISONS</span>
          <span style={{ ...styles.statValue, color: '#00f2fe' }}>{String(comparisons).padStart(4, '0')}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statLabel}>SWAPS</span>
          <span style={{ ...styles.statValue, color: '#ff007f' }}>{String(swaps).padStart(4, '0')}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statLabel}>ARRAY_SIZE</span>
          <span style={{ ...styles.statValue, color: '#39ff14' }}>{String(arraySize).padStart(3, '0')}</span>
        </div>
      </div>

      {/* Visualizer Buttons */}
      <div style={styles.controlsRow}>
        <button 
          onClick={() => generateArray()} 
          style={{ ...styles.hudBtn, border: '1px solid rgba(0, 242, 254, 0.25)', color: '#00f2fe' }}
          className="glow-hover-cyan"
        >
          REGEN_ARRAY
        </button>
        <button 
          onClick={triggerSort} 
          disabled={isRunning || stateRef.current.isSorted}
          style={{ 
            ...styles.hudBtn, 
            border: isRunning || stateRef.current.isSorted ? '1px solid rgba(138, 43, 226, 0.1)' : '1px solid rgba(57, 255, 20, 0.25)', 
            color: isRunning || stateRef.current.isSorted ? '#64748b' : '#39ff14',
            cursor: isRunning || stateRef.current.isSorted ? 'not-allowed' : 'pointer'
          }}
          className={isRunning || stateRef.current.isSorted ? '' : 'glow-hover-green'}
        >
          {isRunning ? 'COMPUTING...' : stateRef.current.isSorted ? 'ARRAY_SORTED' : 'RUN_SORT'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  visualizerPanel: {
    overflow: 'hidden',
    border: '1px solid rgba(138, 43, 226, 0.25)',
    boxShadow: '0 8px 32px 0 rgba(138, 43, 226, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    height: '420px',
    background: 'rgba(10, 6, 27, 0.95)', /* Opaque dark background to block text-slicing background lines */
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
    backgroundColor: '#ff007f',
    boxShadow: '0 0 8px #ff007f',
    animation: 'pulse 2s infinite',
  },
  panelTitle: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.65rem',
    color: '#8a2be2',
    letterSpacing: '0.5px',
    flexGrow: 1,
  },
  algoBadge: {
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.6rem',
    padding: '2px 6px',
    borderRadius: '4px',
    background: 'rgba(138, 43, 226, 0.15)',
    border: '1px solid rgba(138, 43, 226, 0.3)',
    color: '#ffffff',
  },
  canvasContainer: {
    flexGrow: 1,
    background: '#04020a',
    position: 'relative',
    display: 'flex',
    alignItems: 'flex-end',
  },
  visualizerCanvas: {
    width: '100%',
    height: '300px',
    display: 'block',
  },
  hudTerminal: {
    background: 'rgba(5, 2, 15, 0.95)',
    padding: '8px 16px',
    borderTop: '1px solid rgba(138, 43, 226, 0.12)',
    borderBottom: '1px solid rgba(138, 43, 226, 0.12)',
    fontFamily: "'Fira Code', monospace",
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  statLabel: {
    fontSize: '0.55rem',
    color: '#64748b',
    letterSpacing: '0.5px',
  },
  statValue: {
    fontSize: '0.85rem',
    fontWeight: 'bold',
  },
  controlsRow: {
    display: 'flex',
    padding: '8px 14px',
    background: 'rgba(10, 6, 27, 0.8)',
    gap: '12px',
  },
  hudBtn: {
    flex: 1,
    padding: '8px 0',
    fontFamily: "'Fira Code', monospace",
    fontSize: '0.68rem',
    fontWeight: '700',
    borderRadius: '4px',
    background: 'rgba(5, 2, 15, 0.5)',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
  },
};

export default SortingVisualizer;
