const PlanetaryOrbit = () => {
  const planets = [
    { 
      name: "Mercury", 
      color: "bg-accent/80", 
      size: "w-3 h-3", 
      orbitSize: "w-32 h-32",
      speed: "animate-[orbit_8s_linear_infinite]",
      delay: "delay-0"
    },
    { 
      name: "Venus", 
      color: "bg-primary/90", 
      size: "w-4 h-4", 
      orbitSize: "w-48 h-48",
      speed: "animate-[orbit_12s_linear_infinite]",
      delay: "delay-1000"
    },
    { 
      name: "Mars", 
      color: "bg-destructive/80", 
      size: "w-3 h-3", 
      orbitSize: "w-64 h-64",
      speed: "animate-[orbit_16s_linear_infinite]",
      delay: "delay-2000"
    },
    { 
      name: "Jupiter", 
      color: "bg-secondary/70", 
      size: "w-6 h-6", 
      orbitSize: "w-80 h-80",
      speed: "animate-[orbit_24s_linear_infinite]",
      delay: "delay-3000"
    }
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Central Sun */}
      <div className="relative">
        <div className="w-8 h-8 bg-accent rounded-full glow-accent animate-pulse-glow"></div>
        
        {/* Orbital Paths */}
        {planets.map((planet, index) => (
          <div
            key={planet.name}
            className={`absolute inset-0 flex items-center justify-center ${planet.orbitSize} transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2`}
          >
            {/* Orbit Ring */}
            <div className={`${planet.orbitSize} border border-primary/10 rounded-full`}></div>
            
            {/* Planet */}
            <div className={`${planet.speed} ${planet.delay}`}>
              <div className={`${planet.size} ${planet.color} rounded-full glow-primary`}>
                <div className="absolute inset-0 rounded-full animate-twinkle bg-white/20"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { PlanetaryOrbit };