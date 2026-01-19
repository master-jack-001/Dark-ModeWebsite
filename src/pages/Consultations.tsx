import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Clock, Globe, Video, Phone, MessageCircle, Heart, Briefcase, Home } from "lucide-react";

const Consultations = () => {
  const astrologers = [
    {
      id: 1,
      name: "Pandit Rajesh Sharma",
      specialty: "Vedic Astrology & Vastu",
      experience: "15 Years",
      rating: 4.9,
      reviews: 2847,
      languages: ["Hindi", "English", "Sanskrit"],
      price: "₹2,500/hour",
      availability: "Available Now",
      image: "/placeholder.svg",
      expertise: ["Marriage", "Career", "Health", "Spiritual Growth"]
    },
    {
      id: 2,
      name: "Dr. Meera Krishnan",
      specialty: "Nadi Astrology & Palmistry",
      experience: "12 Years",
      rating: 4.8,
      reviews: 1923,
      languages: ["Tamil", "English", "Telugu"],
      price: "₹3,000/hour",
      availability: "Next: 2:30 PM",
      image: "/placeholder.svg",
      expertise: ["Love Life", "Finance", "Career Transition"]
    },
    {
      id: 3,
      name: "Acharya Vikram Joshi",
      specialty: "KP Astrology & Numerology",
      experience: "20 Years",
      rating: 4.9,
      reviews: 3456,
      languages: ["Hindi", "English", "Gujarati"],
      price: "₹4,000/hour",
      availability: "Available Now",
      image: "/placeholder.svg",
      expertise: ["Business", "Property", "Legal Matters"]
    }
  ];

  const consultationTypes = [
    {
      title: "Birth Chart Analysis",
      description: "Complete life reading based on your natal chart",
      duration: "60-90 mins",
      price: "₹2,500",
      icon: Star
    },
    {
      title: "Career Guidance",
      description: "Professional path and timing for career moves",
      duration: "45 mins",
      price: "₹2,000",
      icon: Briefcase
    },
    {
      title: "Relationship Compatibility",
      description: "Love, marriage, and relationship analysis",
      duration: "60 mins",
      price: "₹2,200",
      icon: Heart
    },
    {
      title: "Vastu Consultation",
      description: "Home and office space alignment guidance",
      duration: "45 mins",
      price: "₹1,800",
      icon: Home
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
              Sacred Consultations
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with ancient wisdom through experienced astrologers. Personal guidance for your cosmic journey.
            </p>
          </div>

          {/* Consultation Types */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              Sacred Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {consultationTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <Card key={index} className="glass-card hover:glow-primary transition-all duration-300 cursor-pointer group">
                    <CardHeader className="text-center">
                      <Icon className="w-12 h-12 mx-auto text-primary mb-4 group-hover:scale-110 transition-transform" />
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-4">
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                      <div className="space-y-2">
                        <Badge variant="outline" className="border-primary/30">
                          <Clock className="w-3 h-3 mr-1" />
                          {type.duration}
                        </Badge>
                        <div className="text-lg font-semibold text-primary">{type.price}</div>
                      </div>
                      <Button variant="ethereal" size="sm" className="w-full">
                        Book Now
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Expert Astrologers */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              Meet Our Cosmic Guides
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {astrologers.map((astrologer) => (
                <Card key={astrologer.id} className="glass-card hover:glow-primary transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-16 h-16 border-2 border-primary/30">
                        <AvatarImage src={astrologer.image} alt={astrologer.name} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {astrologer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-1">{astrologer.name}</CardTitle>
                        <p className="text-sm text-primary font-medium">{astrologer.specialty}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm ml-1">{astrologer.rating}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({astrologer.reviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Experience:</span>
                        <div className="font-medium">{astrologer.experience}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Price:</span>
                        <div className="font-medium text-primary">{astrologer.price}</div>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-sm text-muted-foreground">Languages:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {astrologer.languages.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs border-secondary/30">
                            <Globe className="w-3 h-3 mr-1" />
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-sm text-muted-foreground">Expertise:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {astrologer.expertise.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs border-accent/30">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-primary/10">
                      <div className="flex items-center justify-between mb-3">
                        <Badge 
                          variant={astrologer.availability.includes("Available") ? "default" : "secondary"}
                          className="bg-primary/10"
                        >
                          {astrologer.availability}
                        </Badge>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="cosmic" size="sm" className="flex-1">
                          <Video className="w-4 h-4 mr-1" />
                          Video Call
                        </Button>
                        <Button variant="ethereal" size="sm" className="flex-1">
                          <Phone className="w-4 h-4 mr-1" />
                          Voice Call
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/30">
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center py-12">
            <Card className="glass-card border-primary/20 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-display font-bold text-gradient-primary mb-4">
                  First Consultation Special
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get 20% off your first reading with any of our certified astrologers. 
                  Limited time cosmic blessing for new seekers.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="cosmic" size="lg">
                    Claim Your Discount
                  </Button>
                  <Button variant="outline" size="lg" className="border-primary/30">
                    View All Packages
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Consultations;