import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const MoonMailSignup = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Moon Mail Activated! ✨",
        description: "You'll receive cosmic insights with each lunar cycle.",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-24 px-6 relative">
      {/* Mystical Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-secondary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-primary/10 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-accent/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        <Card className="glass-card glow-secondary">
          <CardContent className="p-12 text-center">
            <div className="mb-8">
              <div className="text-6xl mb-6 animate-float">🌙</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-mystical mb-4">
                Moon Mail
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Receive cosmic insights, temple timings, and celestial guidance 
                with each lunar cycle. Join thousands following the cosmic rhythm.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <Input
                  type="email"
                  placeholder="your.email@cosmos.space"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-glass border-primary/30 focus:border-primary focus:glow-primary text-center text-lg py-6 group-hover:border-primary/50 transition-all duration-300"
                />
                <div className="absolute inset-0 border border-primary/20 rounded-lg pointer-events-none group-hover:glow-primary transition-all duration-300"></div>
              </div>
              
              <Button
                type="submit"
                variant="cosmic"
                size="lg"
                className="w-full group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Subscribe to Moon Mail
                  <span className="animate-twinkle">✨</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </form>
            
            <p className="mt-6 text-sm text-muted-foreground">
              Sacred wisdom delivered monthly. Unsubscribe anytime with cosmic gratitude. 🙏
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MoonMailSignup;