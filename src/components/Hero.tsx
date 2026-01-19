import { Button } from "@/components/ui/button";
import { PlanetaryOrbit } from "./PlanetaryOrbit";
import { ParticleSystem } from "./ParticleSystem";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-cosmic">
        <ParticleSystem />
        
        {/* Temple Silhouettes */}
        <div className="absolute bottom-0 left-0 w-full h-48 opacity-20">
          <div className="absolute bottom-0 left-10 w-32 h-40 bg-gradient-to-t from-accent/30 to-transparent"></div>
          <div className="absolute bottom-0 left-48 w-24 h-32 bg-gradient-to-t from-accent/20 to-transparent"></div>
          <div className="absolute bottom-0 right-32 w-28 h-36 bg-gradient-to-t from-accent/25 to-transparent"></div>
          <div className="absolute bottom-0 right-8 w-20 h-28 bg-gradient-to-t from-accent/15 to-transparent"></div>
        </div>
        
        {/* River Flow Effect */}
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-river-flow"></div>
      </div>

      {/* Planetary System */}
      <PlanetaryOrbit />
      
      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient-mystical leading-tight">
            Where Cosmos Flows Through Tradition
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Vidhaan blends planets, rivers, and temples into living guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              variant="cosmic" 
              size="lg"
              className="group relative overflow-hidden"
            >
              <span className="relative z-10">Generate Free Mini-Reading</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Button>
            
            <Button 
              variant="ethereal" 
              size="lg"
              className="group"
            >
              Book a Live Session
            </Button>
          </div>
        </div>
        
        {/* Floating Tagline */}
        <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2">
          <div className="glass-card px-6 py-3 glow-primary">
            <p className="text-primary font-medium tracking-wide">
              "May Vidhaan bring clarity, flow, and harmony."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;