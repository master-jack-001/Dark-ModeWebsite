import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

const ParticleSystem = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          delay: Math.random() * 8,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
      
      {/* River Flow Lines */}
      <div className="absolute top-1/4 left-0 w-full">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-river-flow"></div>
      </div>
      <div className="absolute top-2/3 left-0 w-full">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-river-flow" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="absolute top-3/4 left-0 w-full">
        <div className="h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent animate-river-flow" style={{ animationDelay: '4s' }}></div>
      </div>
    </div>
  );
};

export { ParticleSystem };