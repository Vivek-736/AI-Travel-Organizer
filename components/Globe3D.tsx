'use client';

import React, { useEffect, useRef } from 'react';

const Globe3D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      const container = canvas.parentElement;
      if (!container) return;
      
      const size = Math.min(container.clientWidth, container.clientHeight, 600);
      canvas.width = size;
      canvas.height = size;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.85;

    // More realistic continent shapes (simplified)
    const continents = [
      // North America
      { lat: 40, lon: -100, size: 30 },
      { lat: 50, lon: -95, size: 25 },
      { lat: 35, lon: -80, size: 20 },
      
      // South America
      { lat: -10, lon: -60, size: 25 },
      { lat: -20, lon: -65, size: 20 },
      
      // Europe
      { lat: 50, lon: 10, size: 20 },
      { lat: 55, lon: 20, size: 15 },
      
      // Africa
      { lat: 0, lon: 20, size: 30 },
      { lat: -15, lon: 25, size: 25 },
      
      // Asia
      { lat: 30, lon: 90, size: 35 },
      { lat: 50, lon: 100, size: 30 },
      { lat: 20, lon: 80, size: 20 },
      
      // Australia
      { lat: -25, lon: 135, size: 18 },
    ];

    // Generate dots for each continent
    const dots: { x: number; y: number; z: number; color: string }[] = [];
    
    // Add continent dots
    continents.forEach(continent => {
      const numDots = Math.floor(continent.size * 15);
      for (let i = 0; i < numDots; i++) {
        const latOffset = (Math.random() - 0.5) * continent.size;
        const lonOffset = (Math.random() - 0.5) * continent.size;
        
        const lat = (continent.lat + latOffset) * Math.PI / 180;
        const lon = (continent.lon + lonOffset) * Math.PI / 180;
        
        const x = radius * Math.cos(lat) * Math.cos(lon);
        const y = radius * Math.sin(lat);
        const z = radius * Math.cos(lat) * Math.sin(lon);
        
        dots.push({ x, y, z, color: '#10b981' }); // Green for land
      }
    });

    // Add ocean dots
    const numOceanDots = 600;
    for (let i = 0; i < numOceanDots; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      dots.push({ x, y, z, color: '#3b82f6' }); // Blue for ocean
    }

    // Animation loop
    let animationId: number;
    
    const animate = () => {
      // Create gradient background
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.2);
      gradient.addColorStop(0, '#1e293b');
      gradient.addColorStop(1, '#0f172a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      rotationRef.current += 0.002;
      
      // Sort dots by z-index for proper rendering
      const sortedDots = dots.map(dot => {
        const rotatedX = dot.x * Math.cos(rotationRef.current) - dot.z * Math.sin(rotationRef.current);
        const rotatedZ = dot.x * Math.sin(rotationRef.current) + dot.z * Math.cos(rotationRef.current);
        return { ...dot, rotatedX, rotatedZ };
      }).sort((a, b) => a.rotatedZ - b.rotatedZ);
      
      // Draw dots
      sortedDots.forEach(dot => {
        if (dot.rotatedZ > -radius * 0.3) {
          const scale = 1 + (dot.rotatedZ / radius) * 0.4;
          const opacity = 0.4 + (dot.rotatedZ / radius) * 0.6;
          const size = (dot.color === '#10b981' ? 2.5 : 1.5) * scale;
          
          // Add glow effect for land
          if (dot.color === '#10b981') {
            ctx.shadowBlur = 8;
            ctx.shadowColor = 'rgba(16, 185, 129, 0.5)';
          } else {
            ctx.shadowBlur = 0;
          }
          
          ctx.fillStyle = dot.color === '#10b981' 
            ? `rgba(16, 185, 129, ${opacity})` 
            : `rgba(59, 130, 246, ${opacity * 0.6})`;
          
          ctx.beginPath();
          ctx.arc(centerX + dot.rotatedX, centerY + dot.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      
      ctx.shadowBlur = 0;
      
      // Draw atmosphere glow
      const glowGradient = ctx.createRadialGradient(centerX, centerY, radius * 0.9, centerX, centerY, radius * 1.15);
      glowGradient.addColorStop(0, 'rgba(59, 130, 246, 0)');
      glowGradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.1)');
      glowGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw globe outline with glow
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(59, 130, 246, 0.6)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      
      // Draw latitude lines
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.15)';
      ctx.lineWidth = 1;
      for (let i = -60; i <= 60; i += 30) {
        const y = centerY - (radius * Math.sin(i * Math.PI / 180));
        const ellipseRadius = radius * Math.cos(i * Math.PI / 180);
        ctx.beginPath();
        ctx.ellipse(centerX, y, ellipseRadius, ellipseRadius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      // Draw longitude lines
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI / 6) + rotationRef.current;
        const rx = radius * Math.abs(Math.cos(angle)) * 0.3;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, rx, radius, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="max-w-full max-h-full"
      />
    </div>
  );
};

export default Globe3D;
