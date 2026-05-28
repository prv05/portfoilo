import React, { useEffect, useRef, useState } from 'react';

const CyberSphere = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  // Interactive control states
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = containerRef.current.offsetWidth || 400;
    let height = canvas.height = 365;

    // Build nodes using Fibonacci spiral from user skill list
    const skillList = [
      "C", "C++", "Python", "Java", "AWS", "GCP", "Linux", "Git", "GitHub", 
      "CI/CD", "Docker", "React", "Node.js", "Express", "MySQL", "MongoDB", 
      "Flask", "RAG", "NLP", "LangChain", "Computer Vision", "PyTorch", "NumPy"
    ];
    const numNodes = skillList.length;
    const nodes = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle in radians

    for (let i = 0; i < numNodes; i++) {
      const y = 1 - (i / (numNodes - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y

      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      // Unified color scheme: cyber cyan blue only
      let color = '#00f2fe'; 

      nodes.push({
        x, y, z,
        name: skillList[i],
        baseColor: color,
        color: color,
        projX: 0,
        projY: 0,
        projSize: 0,
      });
    }

    // Rotation angles
    let angleX = 0.003;
    let angleY = 0.005;

    // Mouse drag controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let dragVelocity = { x: 0, y: 0 };

    const handleMouseDown = (e) => {
      isDragging = true;
      const rect = canvas.getBoundingClientRect();
      previousMousePosition = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (isDragging) {
        const deltaX = mouseX - previousMousePosition.x;
        const deltaY = mouseY - previousMousePosition.y;

        dragVelocity = {
          x: deltaX * 0.005,
          y: deltaY * 0.005,
        };

        angleY += dragVelocity.x;
        angleX -= dragVelocity.y;

        previousMousePosition = { x: mouseX, y: mouseY };
      } else {
        // Hover detection
        let foundNode = null;
        let minDist = 18;

        nodes.forEach((node) => {
          const dx = mouseX - node.projX;
          const dy = mouseY - node.projY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < minDist && node.z > -0.2) {
            minDist = dist;
            foundNode = node;
          }
        });

        if (foundNode) {
          setHoveredNode(foundNode);
          setIsHovered(true);
        } else {
          setHoveredNode(null);
          setIsHovered(false);
        }
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleMouseLeave = () => {
      isDragging = false;
      setHoveredNode(null);
      setIsHovered(false);
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Touch events for mobile
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        const rect = canvas.getBoundingClientRect();
        previousMousePosition = {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
    };

    const handleTouchMove = (e) => {
      if (isDragging && e.touches.length === 1) {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.touches[0].clientX - rect.left;
        const mouseY = e.touches[0].clientY - rect.top;

        const deltaX = mouseX - previousMousePosition.x;
        const deltaY = mouseY - previousMousePosition.y;

        dragVelocity = {
          x: deltaX * 0.008,
          y: deltaY * 0.008,
        };

        angleY += dragVelocity.x;
        angleX -= dragVelocity.y;

        previousMousePosition = { x: mouseX, y: mouseY };
      }
    };

    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleMouseUp);

    // Render loop
    let animationFrameId;
    const sphereRadius = Math.min(width, height) * 0.46;
    const centerX = width / 2;
    const centerY = height / 2;

    const rotateX = (node, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = node.y * cos - node.z * sin;
      const z1 = node.z * cos + node.y * sin;
      node.y = y1;
      node.z = z1;
    };

    const rotateY = (node, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = node.x * cos - node.z * sin;
      const z1 = node.z * cos + node.x * sin;
      node.x = x1;
      node.z = z1;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw futuristic grid backdrop
      ctx.strokeStyle = 'rgba(138, 43, 226, 0.04)';
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Physics/Decay rotation
      if (!isDragging) {
        angleX *= 0.95;
        angleY *= 0.95;
        // Keep baseline rotation
        rotateX({ y: 1, z: 0 }, 0.001);
        nodes.forEach((node) => {
          rotateY(node, angleY + 0.004);
          rotateX(node, angleX + 0.002);
        });
      } else {
        nodes.forEach((node) => {
          rotateY(node, dragVelocity.x);
          rotateX(node, dragVelocity.y);
        });
        dragVelocity.x *= 0.9;
        dragVelocity.y *= 0.9;
      }

      // Projection mapping
      nodes.forEach((node) => {
        const perspective = 300 / (300 + node.z * sphereRadius);
        node.projX = centerX + node.x * sphereRadius * perspective;
        node.projY = centerY + node.y * sphereRadius * perspective;
        node.projSize = Math.max(4.5, (node.z + 1.8) * 6); // Larger, brighter dots
      });

      // Painter's algorithm: depth sorting
      const sortedNodes = [...nodes].sort((a, b) => a.z - b.z);

      // Draw Proximity Connections (Holographic Net)
      ctx.lineWidth = 1.5; // Thicker, brighter base lines
      for (let i = 0; i < sortedNodes.length; i++) {
        for (let j = i + 1; j < sortedNodes.length; j++) {
          const n1 = sortedNodes[i];
          const n2 = sortedNodes[j];

          // Compute distance in 3D
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dz = n1.z - n2.z;
          const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Increased threshold to 0.92 to connect all sphere lines beautifully
          if (dist3D < 0.92) {
            // Determine active/highlight connections
            const isActive = hoveredNode && (n1 === hoveredNode || n2 === hoveredNode);
            
            ctx.save();
            if (isActive) {
              ctx.strokeStyle = '#00f2fe';
              ctx.lineWidth = 2.8;
              ctx.shadowColor = '#00f2fe';
              ctx.shadowBlur = 14;
            } else {
              const alpha = Math.max(0.48, (n1.z + n2.z + 2) * 0.45);
              ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
              ctx.shadowColor = '#00f2fe';
              ctx.shadowBlur = 4;
            }

            ctx.beginPath();
            ctx.moveTo(n1.projX, n1.projY);
            ctx.lineTo(n2.projX, n2.projY);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Draw Nodes
      sortedNodes.forEach((node) => {
        ctx.save();

        const isCurrentHovered = hoveredNode === node;
        
        // Node Glow and style mapping
        let fillStyle = node.baseColor;
        let glowColor = node.baseColor;
        let glowBlur = Math.max(8, (node.z + 1) * 12); // High-intensity dot glow

        if (isCurrentHovered) {
          fillStyle = '#ffffff';
          glowColor = '#00f2fe';
          glowBlur = 20;
        }

        ctx.shadowColor = glowColor;
        ctx.shadowBlur = glowBlur;
        ctx.fillStyle = fillStyle;

        ctx.beginPath();
        ctx.arc(node.projX, node.projY, node.projSize, 0, Math.PI * 2);
        ctx.fill();

        // Node outline rings
        ctx.strokeStyle = isCurrentHovered ? '#00f2fe' : 'rgba(0, 242, 254, 0.4)';
        ctx.lineWidth = isCurrentHovered ? 1.8 : 1.0;
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, node.projSize + (isCurrentHovered ? 4 : 2.5), 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();

        // Draw skill name labels next to nodes
        ctx.save();
        const textAlpha = Math.max(0.65, (node.z + 1.1) * 0.55); // High base opacity for bright text labels
        ctx.font = isCurrentHovered 
          ? 'bold 10.5px "Fira Code", monospace' 
          : '8.5px "Fira Code", monospace';
        
        if (isCurrentHovered) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#00f2fe';
          ctx.shadowBlur = 12;
        } else {
          ctx.fillStyle = `rgba(255, 0, 127, ${textAlpha})`; // Glowing distinct neon-pink labels
          ctx.shadowColor = '#ff007f';
          ctx.shadowBlur = 4;
        }

        // Horizontal spacing and vertical alignment offset
        ctx.fillText(node.name, node.projX + node.projSize + 6, node.projY + 3);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = containerRef.current.offsetWidth || 400;
      height = canvas.height = 365;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleMouseUp);
    };
  }, [hoveredNode]);

  return (
    <div ref={containerRef} style={styles.sphereContainer}>
      <canvas ref={canvasRef} style={styles.sphereCanvas} />
    </div>
  );
};

const styles = {
  sphereContainer: {
    width: '100%',
    height: '365px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#04020a',
    position: 'relative',
    overflow: 'hidden',
  },
  sphereCanvas: {
    display: 'block',
    cursor: 'grab',
  },
};

export default CyberSphere;
