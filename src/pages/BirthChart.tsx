import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { CalendarIcon, Clock, MapPin, Star, Download, Eye, Sparkles } from "lucide-react";

const BirthChart = () => {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    place: ""
  });

  const [showChart, setShowChart] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    setShowChart(true);
  };

  // Mock chart data for demonstration
  const planetPositions = [
    { planet: "Sun", sign: "Leo", degree: "15°23'", house: "7th House", strength: "Strong" },
    { planet: "Moon", sign: "Cancer", degree: "8°45'", house: "6th House", strength: "Exalted" },
    { planet: "Mars", sign: "Aries", degree: "22°12'", house: "3rd House", strength: "Own Sign" },
    { planet: "Mercury", sign: "Virgo", degree: "5°38'", house: "8th House", strength: "Exalted" },
    { planet: "Jupiter", sign: "Sagittarius", degree: "18°55'", house: "11th House", strength: "Own Sign" },
    { planet: "Venus", sign: "Libra", degree: "12°29'", house: "9th House", strength: "Exalted" },
    { planet: "Saturn", sign: "Capricorn", degree: "25°41'", house: "12th House", strength: "Own Sign" },
    { planet: "Rahu", sign: "Gemini", degree: "14°17'", house: "5th House", strength: "Average" },
    { planet: "Ketu", sign: "Sagittarius", degree: "14°17'", house: "11th House", strength: "Average" }
  ];

  const keyInsights = [
    {
      title: "Life Purpose",
      description: "Strong Leo Sun in 7th house indicates leadership in partnerships and public life.",
      impact: "High"
    },
    {
      title: "Career Path",
      description: "Jupiter in 11th house suggests success in network-based or social enterprises.",
      impact: "High"
    },
    {
      title: "Relationships",
      description: "Venus exalted in 9th house brings harmony through spiritual connections.",
      impact: "Medium"
    },
    {
      title: "Health Focus",
      description: "Moon in 6th house requires attention to digestive and emotional health.",
      impact: "Medium"
    }
  ];

  return (
    <div className="min-h-screen bg-cosmic constellation-cursor">
      <Navigation />
      
      <main className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center py-12">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-4">
              Birth Chart Galaxy
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Unlock your cosmic blueprint. Discover the planetary positions at your moment of birth.
            </p>
          </div>

          {!showChart ? (
            /* Birth Details Form */
            <div className="max-w-2xl mx-auto mb-12">
              <Card className="glass-card border-primary/20 glow-primary">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">🌌</div>
                  <CardTitle className="text-2xl text-gradient-primary">
                    Enter Your Birth Details
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Precise timing creates precise guidance
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="glass-input"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date" className="text-sm font-medium flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        Birth Date
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange("date", e.target.value)}
                        className="glass-input"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="time" className="text-sm font-medium flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Birth Time
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => handleInputChange("time", e.target.value)}
                        className="glass-input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="place" className="text-sm font-medium flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      Birth Place
                    </Label>
                    <Input
                      id="place"
                      placeholder="City, State, Country"
                      value={formData.place}
                      onChange={(e) => handleInputChange("place", e.target.value)}
                      className="glass-input"
                    />
                  </div>

                  <div className="pt-4">
                    <Button 
                      variant="cosmic" 
                      size="lg" 
                      className="w-full"
                      onClick={handleGenerate}
                      disabled={!formData.name || !formData.date || !formData.time || !formData.place}
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate My Birth Chart
                    </Button>
                  </div>

                  <div className="text-center pt-4 border-t border-primary/10">
                    <p className="text-xs text-muted-foreground">
                      Your birth details are processed securely and never stored without your consent.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Birth Chart Results */
            <div className="space-y-8 mb-12">
              {/* Chart Header */}
              <Card className="glass-card border-primary/20">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-gradient-primary">
                    Birth Chart for {formData.name}
                  </CardTitle>
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      {formData.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {formData.time}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {formData.place}
                    </span>
                  </div>
                </CardHeader>
              </Card>

              {/* Planetary Positions */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-xl text-gradient-primary flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Planetary Positions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {planetPositions.map((planet, index) => (
                      <div key={index} className="glass-card p-4 hover:glow-primary transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-primary">{planet.planet}</h3>
                          <Badge 
                            variant="outline" 
                            className={
                              planet.strength === "Exalted" ? "border-green-400/30 text-green-400" :
                              planet.strength === "Own Sign" ? "border-primary/30 text-primary" :
                              planet.strength === "Strong" ? "border-blue-400/30 text-blue-400" :
                              "border-gray-400/30 text-gray-400"
                            }
                          >
                            {planet.strength}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Sign:</span>
                            <span>{planet.sign}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Degree:</span>
                            <span>{planet.degree}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">House:</span>
                            <span>{planet.house}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Key Insights */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-xl text-gradient-primary flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {keyInsights.map((insight, index) => (
                      <div key={index} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-primary">{insight.title}</h3>
                          <Badge 
                            variant="outline"
                            className={
                              insight.impact === "High" ? "border-red-400/30 text-red-400" :
                              "border-yellow-400/30 text-yellow-400"
                            }
                          >
                            {insight.impact} Impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {insight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="cosmic" size="lg">
                  <Download className="w-5 h-5 mr-2" />
                  Download Full Report
                </Button>
                <Button variant="ethereal" size="lg">
                  Book Chart Reading
                </Button>
                <Button variant="outline" size="lg" className="border-primary/30">
                  Share Chart
                </Button>
              </div>

              {/* New Chart Button */}
              <div className="text-center pt-8 border-t border-primary/10">
                <Button 
                  variant="ghost" 
                  onClick={() => setShowChart(false)}
                  className="text-muted-foreground hover:text-primary"
                >
                  Generate Another Chart
                </Button>
              </div>
            </div>
          )}

          {/* Features Overview */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              What Your Chart Reveals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Life Purpose",
                  description: "Discover your dharma and soul's mission through planetary positions",
                  icon: "🎯"
                },
                {
                  title: "Career Path",
                  description: "Understand your professional strengths and ideal career direction",
                  icon: "💼"
                },
                {
                  title: "Relationships",
                  description: "Insights into love, marriage, and relationship compatibility",
                  icon: "💖"
                },
                {
                  title: "Timing",
                  description: "Best periods for major life decisions and important events",
                  icon: "⏰"
                }
              ].map((feature, index) => (
                <Card key={index} className="glass-card hover:glow-primary transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="text-4xl mb-2">{feature.icon}</div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BirthChart;