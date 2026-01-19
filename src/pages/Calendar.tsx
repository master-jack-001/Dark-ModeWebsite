import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Moon, Sun, Star, MapPin, Clock, Bell } from "lucide-react";

const Calendar = () => {
  const today = new Date();
  const currentDate = today.toLocaleDateString('en-IN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const todayDetails = {
    tithi: "Chaturthi (4th lunar day)",
    nakshatra: "Rohini",
    yoga: "Vyaghata",
    karana: "Gara",
    sunrise: "6:24 AM",
    sunset: "6:18 PM",
    moonrise: "9:45 AM",
    moonset: "9:30 PM",
    paksha: "Shukla (Waxing Moon)"
  };

  const auspiciousTimes = [
    {
      activity: "Temple Worship",
      time: "6:30 AM - 8:00 AM",
      description: "Best time for morning prayers and temple visits",
      type: "favorable"
    },
    {
      activity: "New Ventures",
      time: "10:15 AM - 11:45 AM",
      description: "Auspicious muhurat for starting new projects",
      type: "excellent"
    },
    {
      activity: "Avoid Travel",
      time: "2:00 PM - 3:30 PM",
      description: "Rahu kaal - avoid important activities",
      type: "avoid"
    },
    {
      activity: "Evening Rituals",
      time: "6:00 PM - 7:30 PM",
      description: "Perfect for meditation and spiritual practices",
      type: "favorable"
    }
  ];

  const upcomingFestivals = [
    {
      name: "Karva Chauth",
      date: "November 1, 2024",
      type: "Vrat",
      significance: "Fast observed by married women for husband's long life",
      days: 3
    },
    {
      name: "Diwali",
      date: "November 12, 2024",
      type: "Major Festival",
      significance: "Festival of lights celebrating victory of light over darkness",
      days: 14
    },
    {
      name: "Guru Nanak Jayanti",
      date: "November 15, 2024",
      type: "Spiritual",
      significance: "Birth anniversary of Guru Nanak Dev Ji",
      days: 17
    },
    {
      name: "Kartik Purnima",
      date: "November 27, 2024",
      type: "Sacred Bath",
      significance: "Holy bath in Ganga and other sacred rivers",
      days: 29
    }
  ];

  const templeRecommendations = [
    {
      name: "Kashi Vishwanath Temple",
      location: "Varanasi, UP",
      bestTime: "Early Morning (5:00 AM - 7:00 AM)",
      significance: "Especially auspicious on Rohini Nakshatra",
      distance: "245 km"
    },
    {
      name: "Golden Temple",
      location: "Amritsar, Punjab",
      bestTime: "Before Sunrise",
      significance: "Perfect for spiritual cleansing today",
      distance: "432 km"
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
              Sacred Calendar
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Navigate cosmic rhythms with ancient wisdom. Perfect timing for your spiritual journey.
            </p>
          </div>

          {/* Today's Details */}
          <div className="mb-12">
            <Card className="glass-card border-primary/20 glow-primary">
              <CardHeader className="text-center">
                <div className="text-4xl mb-2">🌙</div>
                <CardTitle className="text-2xl text-gradient-primary">
                  Today: {currentDate}
                </CardTitle>
                <Badge variant="outline" className="border-primary/30 w-fit mx-auto">
                  <Moon className="w-3 h-3 mr-1" />
                  {todayDetails.paksha}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold text-primary">Tithi</h3>
                    <p className="text-sm text-muted-foreground">{todayDetails.tithi}</p>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold text-primary">Nakshatra</h3>
                    <p className="text-sm text-muted-foreground">{todayDetails.nakshatra}</p>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold text-primary">Yoga</h3>
                    <p className="text-sm text-muted-foreground">{todayDetails.yoga}</p>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="font-semibold text-primary">Karana</h3>
                    <p className="text-sm text-muted-foreground">{todayDetails.karana}</p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <Sun className="w-6 h-6 mx-auto text-yellow-400 mb-1" />
                    <div className="text-xs text-muted-foreground">Sunrise</div>
                    <div className="font-medium">{todayDetails.sunrise}</div>
                  </div>
                  <div className="text-center">
                    <Sun className="w-6 h-6 mx-auto text-orange-400 mb-1" />
                    <div className="text-xs text-muted-foreground">Sunset</div>
                    <div className="font-medium">{todayDetails.sunset}</div>
                  </div>
                  <div className="text-center">
                    <Moon className="w-6 h-6 mx-auto text-blue-400 mb-1" />
                    <div className="text-xs text-muted-foreground">Moonrise</div>
                    <div className="font-medium">{todayDetails.moonrise}</div>
                  </div>
                  <div className="text-center">
                    <Moon className="w-6 h-6 mx-auto text-purple-400 mb-1" />
                    <div className="text-xs text-muted-foreground">Moonset</div>
                    <div className="font-medium">{todayDetails.moonset}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Auspicious Times */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              Today's Sacred Timings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {auspiciousTimes.map((time, index) => (
                <Card 
                  key={index} 
                  className={`glass-card ${
                    time.type === 'excellent' ? 'border-green-400/30 glow-green' :
                    time.type === 'favorable' ? 'border-primary/30 glow-primary' :
                    'border-red-400/30 glow-red'
                  } transition-all duration-300`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{time.activity}</CardTitle>
                      <Badge 
                        variant={time.type === 'avoid' ? 'destructive' : 'default'}
                        className={
                          time.type === 'excellent' ? 'bg-green-500/10 text-green-400 border-green-400/30' :
                          time.type === 'favorable' ? 'bg-primary/10 text-primary border-primary/30' :
                          'bg-red-500/10 text-red-400 border-red-400/30'
                        }
                      >
                        {time.type === 'excellent' ? 'Excellent' : 
                         time.type === 'favorable' ? 'Favorable' : 'Avoid'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="font-medium">{time.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{time.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Upcoming Festivals */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              Upcoming Sacred Occasions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingFestivals.map((festival, index) => (
                <Card key={index} className="glass-card hover:glow-primary transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="border-secondary/30">
                        {festival.type}
                      </Badge>
                      <span className="text-sm text-primary font-medium">
                        {festival.days} days
                      </span>
                    </div>
                    <CardTitle className="text-lg">{festival.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{festival.date}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {festival.significance}
                    </p>
                    <Button variant="ethereal" size="sm" className="w-full">
                      <Bell className="w-3 h-3 mr-1" />
                      Set Reminder
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Temple Recommendations */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-center mb-8 text-gradient-primary">
              Best Temples to Visit Today
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {templeRecommendations.map((temple, index) => (
                <Card key={index} className="glass-card hover:glow-primary transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl">{temple.name}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1" />
                      {temple.location} • {temple.distance}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-primary mb-1">Best Visit Time</h4>
                      <p className="text-sm text-muted-foreground">{temple.bestTime}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-primary mb-1">Why Today?</h4>
                      <p className="text-sm text-muted-foreground">{temple.significance}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="cosmic" size="sm" className="flex-1">
                        Get Directions
                      </Button>
                      <Button variant="ethereal" size="sm" className="flex-1">
                        Temple Info
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center py-12">
            <Card className="glass-card border-primary/20 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <CalendarIcon className="w-16 h-16 mx-auto text-primary mb-4" />
                <h3 className="text-2xl font-display font-bold text-gradient-primary mb-4">
                  Personalized Calendar
                </h3>
                <p className="text-muted-foreground mb-6">
                  Get your personalized astrological calendar with birth chart specific timings 
                  and recommendations tailored to your cosmic blueprint.
                </p>
                <Button variant="cosmic" size="lg">
                  Create My Sacred Calendar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Calendar;