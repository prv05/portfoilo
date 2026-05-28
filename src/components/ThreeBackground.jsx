import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Dimensions
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 100;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: containerRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Generation Constants
    const particleCount = 200;
    const maxDistance = 45;
    
    // Buffer Geometries
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    // Initialize positions and velocities
    for (let i = 0; i < particleCount; i++) {
      // Space out particles in a 3D box
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

      // Small organic velocities
      velocities.push({
        x: (Math.random() - 0.5) * 0.15,
        y: (Math.random() - 0.5) * 0.15,
        z: (Math.random() - 0.5) * 0.15,
      });
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle Texture (draw a clean circular glow)
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(0, 242, 254, 1)');
      gradient.addColorStop(0.3, 'rgba(0, 242, 254, 0.8)');
      gradient.addColorStop(1, 'rgba(0, 242, 254, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvas);
    };

    // Material
    const particleMaterial = new THREE.PointsMaterial({
      size: 1.5,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // Particle System
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // Dynamic Connections Line Geometry
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x8a2be2, // Purple connections
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
    });

    let lineSegments;
    const updateConnections = (coords) => {
      if (lineSegments) scene.remove(lineSegments);

      const linePositions = [];
      const len = particleCount;

      for (let i = 0; i < len; i++) {
        for (let j = i + 1; j < len; j++) {
          const dx = coords[i * 3] - coords[j * 3];
          const dy = coords[i * 3 + 1] - coords[j * 3 + 1];
          const dz = coords[i * 3 + 2] - coords[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            linePositions.push(coords[i * 3], coords[i * 3 + 1], coords[i * 3 + 2]);
            linePositions.push(coords[j * 3], coords[j * 3 + 1], coords[j * 3 + 2]);
          }
        }
      }

      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);
    };

    // Interaction states
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollPercent = 0;

    const handleMouseMove = (e) => {
      // Normalize mouse coordinates to [-1, 1]
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        scrollPercent = scrollTop / docHeight;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Animation loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Access active positions
      const positionsAttr = particleGeometry.attributes.position;
      const coords = positionsAttr.array;

      for (let i = 0; i < particleCount; i++) {
        // Move particles organically
        coords[i * 3] += velocities[i].x;
        coords[i * 3 + 1] += velocities[i].y;
        coords[i * 3 + 2] += velocities[i].z;

        // Apply mouse force (attraction)
        // Convert screen mouse to scene coordinates (rough scale)
        const mx = mouse.x * 60;
        const my = mouse.y * 60;
        const dx = mx - coords[i * 3];
        const dy = my - coords[i * 3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 50) {
          // Attract/drift slightly towards mouse
          coords[i * 3] += dx * 0.001;
          coords[i * 3 + 1] += dy * 0.001;
        }

        // Boundary checks (bounce back)
        const bound = 100;
        if (Math.abs(coords[i * 3]) > bound) velocities[i].x *= -1;
        if (Math.abs(coords[i * 3 + 1]) > bound) velocities[i].y *= -1;
        if (Math.abs(coords[i * 3 + 2]) > bound) velocities[i].z *= -1;
      }

      positionsAttr.needsUpdate = true;
      updateConnections(coords);

      // Link camera position / rotation to scroll triggers
      particleSystem.rotation.y = scrollPercent * Math.PI * 1.5;
      particleSystem.rotation.x = scrollPercent * Math.PI * 0.5 + mouse.y * 0.1;
      particleSystem.rotation.z = mouse.x * 0.05;

      // Zoom camera in and out slightly as they scroll
      camera.position.z = 100 - scrollPercent * 30;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      
      scene.remove(particleSystem);
      if (lineSegments) scene.remove(lineSegments);
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default ThreeBackground;
