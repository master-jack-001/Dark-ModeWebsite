import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    title: "Planets in Motion",
    subtitle: "Your chart becomes a living galaxy",
    description: "Watch celestial bodies dance through your birth chart, revealing timing and potential with cosmic precision.",
    icon: "🪐",
    gradient: "from-secondary/20 to-primary/20"
  },
  {
    title: "Rivers as Rhythm", 
    subtitle: "Align your flow with sacred waters",
    description: "Sacred rivers hold the pulse of time. Discover auspicious moments flowing through ancient waterways.",
    icon: "🌊",
    gradient: "from-primary/20 to-accent/20"
  },
  {
    title: "Temples as Memory",
    subtitle: "Ancient spaces guiding modern choices", 
    description: "Temple energies amplify intentions. Find the perfect sacred space for your spiritual practices.",
    icon: "🏛️",
    gradient: "from-accent/20 to-secondary/20"
  }
];

const ThreePillars = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
            Three Sacred Pillars
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ancient wisdom meets cosmic intelligence through three interconnected paths of guidance.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <Card 
              key={pillar.title}
              className="glass-card group hover:glow-primary transition-all duration-500 cursor-pointer"
            >
              <CardContent className="p-8 text-center relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  {/* Animated Icon */}
                  <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500 animate-float" 
                       style={{ animationDelay: `${index * 0.5}s` }}>
                    {pillar.icon}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-gradient-mystical mb-3">
                    {pillar.title}
                  </h3>
                  
                  <h4 className="text-lg font-medium text-primary mb-4">
                    {pillar.subtitle}
                  </h4>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                  
                  {/* Decorative Element */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent group-hover:via-accent transition-colors duration-500"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreePillars;