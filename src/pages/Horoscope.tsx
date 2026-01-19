import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp, Heart, Briefcase, Zap } from "lucide-react";

const Horoscope = () => {
  const zodiacSigns = [
    { name: "Aries", period: "Mar 21 - Apr 19", icon: "♈", color: "text-red-400" },
    { name: "Taurus", period: "Apr 20 - May 20", icon: "♉", color: "text-green-400" },
    { name: "Gemini", period: "May 21 - Jun 20", icon: "♊", color: "text-yellow-400" },
    { name: "Cancer", period: "Jun 21 - Jul 22", icon: "♋", color: "text-blue-400" },
    { name: "Leo", period: "Jul 23 - Aug 22", icon: "♌", color: "text-orange-400" },
    { name: "Virgo", period: "Aug 23 - Sep 22", icon: "♍", color: "text-purple-400" },
    { name: "Libra", period: "Sep 23 - Oct 22", icon: "♎", color: "text-pink-400" },
    { name: "Scorpio", period: "Oct 23 - Nov 21", icon: "♏", color: "text-red-500" },
    { name: "Sagittarius", period: "Nov 22 - Dec 21", icon: "♐", color: "text-indigo-400" },
    { name: "Capricorn", period: "Dec 22 - Jan 19", icon: "♑", color: "text-gray-400" },
    { name: "Aquarius", period: "Jan 20 - Feb 18", icon: "♒", color: "text-cyan-400" },
    { name: "Pisces", period: "Feb 19 - Mar 20", icon: "♓", color: "text-teal-400" },
  ];

  const dailyHighlight = {
    sign: "Leo",
    icon: "♌",
    prediction: "The cosmic currents favor bold moves today. Jupiter's alignment brings opportunities in creative ventures.",
    love: "4/5",
    career: "5/5",
    health: "3/5",
    lucky: ["7", "Golden Yellow", "Sunstone"]
  };

  return (
    <div className="min-h-screen bg-cosmic constellation-cursor">
      <Navigation />
      
      <main className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center py-12">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-4">
              Daily Horoscope
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cosmic wisdom for your celestial journey. Navigate life's currents with stellar guidance.
            </p>
          </div>

          {/* Featured Daily Reading */}
          <div className="mb-12">
            <Card className="glass-card border-primary/20 glow-primary">
              <CardHeader className="text-center">
                <div className="text-6xl mb-2">{dailyHighlight.icon}</div>
                <CardTitle className="text-2xl text-gradient-primary">
                  Today's Cosmic Spotlight: {dailyHighlight.sign}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg text-center leading-relaxed">
                  {dailyHighlight.prediction}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center space-y-2">
                    <Heart className="w-8 h-8 mx-auto text-primary" />
                    <h3 className="font-semibold">Love</h3>
                    <div className="flex justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < parseInt(dailyHighlight.love) ? "text-primary fill-current" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <Briefcase className="w-8 h-8 mx-auto text-secondary" />
                    <h3 className="font-semibold">Career</h3>
                    <div className="flex justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < parseInt(dailyHighlight.career) ? "text-secondary fill-current" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <Zap className="w-8 h-8 mx-auto text-accent" />
                    <h3 className="font-semibold">Vitality</h3>
                    <div className="flex justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < parseInt(dailyHighlight.health) ? "text-accent fill-current" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <Badge variant="outline" className="border-primary/30">
                    Lucky Number: {dailyHighlight.lucky[0]}
                  </Badge>
                  <Badge variant="outline" className="border-secondary/30">
                    Lucky Color: {dailyHighlight.lucky[1]}
                  </Badge>
                  <Badge variant="outline" className="border-accent/30">
                    Lucky Stone: {dailyHighlight.lucky[2]}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* All Zodiac Signs */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              All Signs Today
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {zodiacSigns.map((sign) => (
                <Card key={sign.name} className="glass-card hover:glow-primary transition-all duration-300 cursor-pointer group">
                  <CardHeader className="text-center pb-3">
                    <div className={`text-4xl mb-2 group-hover:scale-110 transition-transform ${sign.color}`}>
                      {sign.icon}
                    </div>
                    <CardTitle className="text-lg">{sign.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{sign.period}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button variant="ethereal" className="w-full" size="sm">
                      Read Today's Fortune
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Weekly & Monthly Options */}
          <div className="text-center py-12">
            <h2 className="text-2xl font-display font-bold mb-6 text-gradient-primary">
              Extended Cosmic Readings
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cosmic" size="lg">
                Weekly Horoscope
              </Button>
              <Button variant="ethereal" size="lg">
                Monthly Forecast
              </Button>
              <Button variant="outline" size="lg" className="border-primary/30">
                Yearly Overview
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Horoscope;