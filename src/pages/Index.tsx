import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ThreePillars from "@/components/ThreePillars";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import MoonMailSignup from "@/components/MoonMailSignup";

const Index = () => {
  return (
    <main className="min-h-screen bg-cosmic constellation-cursor overflow-x-hidden">
      <Navigation />
      <Hero />
      <ThreePillars />
      <TestimonialCarousel />
      <MoonMailSignup />
      
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-8 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              <span className="text-2xl animate-twinkle">✨</span>
              <div className="w-8 h-px bg-gradient-to-r from-primary via-transparent to-transparent"></div>
            </div>
            
            <h3 className="text-2xl font-display font-bold text-gradient-primary mb-4">
              Vidhaan
            </h3>
            
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Where cosmic wisdom flows through sacred tradition, guiding your journey with celestial clarity.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <a href="/birth-chart" className="hover:text-primary transition-colors">Birth Charts</a>
              <a href="/calendar" className="hover:text-primary transition-colors">Temple Guide</a>
              <a href="/calendar" className="hover:text-primary transition-colors">River Calendar</a>
              <a href="/consultations" className="hover:text-primary transition-colors">Consultations</a>
            </div>
            
            <div className="mt-8 pt-6 border-t border-primary/10">
              <p className="text-xs text-muted-foreground/70">
                © 2024 Vidhaan. Cosmic guidance rooted in ancient wisdom. ॐ
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;