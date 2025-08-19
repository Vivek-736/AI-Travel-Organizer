'use client';

import React, { useEffect, useState } from 'react';
import { Home, Search, ArrowLeft, Zap } from 'lucide-react';

const NotFoundPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleMouseMove = (e: any) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.2,
    }));

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    setParticles(newParticles);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const FloatingParticle = ({ particle }: any) => (
    <div
      className="absolute rounded-full bg-blue-500 pointer-events-none animate-pulse"
      style={{
        left: particle.x,
        top: particle.y,
        width: particle.size,
        height: particle.size,
        opacity: particle.opacity,
        animation: `float-${particle.id} ${particle.speed * 3}s ease-in-out infinite`,
      }}
    />
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const GlitchText = ({ children, className }: any) => (
    <div className={`relative ${className}`}>
      <span className="relative z-10">{children}</span>
      <span 
        className="absolute top-0 left-0 text-blue-500 animate-pulse"
        style={{ 
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
          animation: 'glitch-1 2s infinite'
        }}
      >
        {children}
      </span>
      <span 
        className="absolute top-0 left-0 text-black animate-pulse"
        style={{ 
          clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
          animation: 'glitch-2 2s infinite'
        }}
      >
        {children}
      </span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-slate-100 relative overflow-hidden">
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes glitch-1 {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-2px); }
          40% { transform: translateX(-2px); }
          60% { transform: translateX(2px); }
          80% { transform: translateX(2px); }
        }
        @keyframes glitch-2 {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(2px); }
          40% { transform: translateX(2px); }
          60% { transform: translateX(-2px); }
          80% { transform: translateX(-2px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.8), 0 0 60px rgba(59, 130, 246, 0.4); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(particle => (
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          <FloatingParticle key={particle.id} particle={particle} />
        ))}
      </div>

      {/* Interactive cursor glow */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none mix-blend-multiply opacity-30 transition-all duration-300 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-blue-200 rounded-full animate-spin opacity-20" style={{ animationDuration: '20s' }} />
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-blue-500 to-black opacity-10 rounded-lg animate-float" />
        <div className="absolute bottom-32 left-40 w-16 h-16 border-2 border-black opacity-20 rotate-45 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 border border-blue-300 rounded-full animate-ping opacity-20" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* Main 404 */}
        <div className="mb-8 animate-float">
          <GlitchText className="text-9xl md:text-[12rem] lg:text-[16rem] font-black bg-gradient-to-r from-blue-600 via-black to-blue-800 bg-clip-text text-transparent">
            404
          </GlitchText>
        </div>

        {/* Glowing divider */}
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-8 animate-pulse-glow rounded-full" />

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent animate-pulse">
          Page Not Found
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
          Oops! Looks like you&apos;ve ventured into the digital void. 
          <span className="block mt-2 text-blue-600 font-medium">
            The page you&apos;re looking for has gone on an adventure.
          </span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex items-center gap-3">
              <Home className="w-6 h-6" />
              Go Home
            </div>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transform scale-0 group-hover:scale-100 transition-all duration-500 rounded-full" />
          </button>

          <button className="group relative px-8 py-4 border-2 border-slate-900 text-slate-900 rounded-full font-semibold text-lg hover:bg-slate-900 hover:text-white transform hover:scale-105 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-slate-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            <div className="relative flex items-center gap-3">
              <Search className="w-6 h-6" />
              Search Site
            </div>
          </button>

          <button className="group relative px-8 py-4 bg-black text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-700 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex items-center gap-3">
              <ArrowLeft className="w-6 h-6" />
              Go Back
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-black rounded-full opacity-0 group-hover:opacity-30 blur transition-opacity duration-300" />
          </button>
        </div>

        {/* Fun fact */}
        <div className="mt-16 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-blue-100 shadow-xl max-w-md">
          <div className="flex items-center gap-3 mb-3">
            <Zap className="w-6 h-6 text-blue-500" />
            <h3 className="font-semibold text-slate-900">Did you know?</h3>
          </div>
          <p className="text-slate-600">
            The first 404 error was at CERN in 1992. The missing page was about the World Wide Web project itself!
          </p>
        </div>
      </div>

      {/* Bottom decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="w-full h-24 text-blue-100" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
        </svg>
      </div>
    </div>
  );
};

export default NotFoundPage;
