import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    text: "Vidhaan revealed the perfect muhurta for my wedding. The temple recommendations felt divinely guided.",
    rating: 5,
    planet: "Venus"
  },
  {
    name: "Arjun Patel", 
    location: "Ahmedabad",
    text: "The birth chart galaxy visualization made astrology finally make sense. Beautiful and insightful.",
    rating: 5,
    planet: "Jupiter" 
  },
  {
    name: "Meera Krishnan",
    location: "Chennai", 
    text: "Connecting my chart to sacred rivers opened new spiritual pathways. Truly transformative.",
    rating: 5,
    planet: "Moon"
  },
  {
    name: "Vikram Singh",
    location: "Jaipur",
    text: "The temple timing suggestions aligned perfectly with my meditation practice. Profound guidance.",
    rating: 5,
    planet: "Mars"
  }
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-ethereal opacity-30"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient-primary mb-16">
          Cosmic Testimonials
        </h2>
        
        <div className="relative h-80 flex items-center justify-center">
          {testimonials.map((testimonial, index) => {
            const isActive = index === currentIndex;
            const isPrev = index === (currentIndex - 1 + testimonials.length) % testimonials.length;
            const isNext = index === (currentIndex + 1) % testimonials.length;
            
            return (
              <Card
                key={testimonial.name}
                className={`absolute glass-card transition-all duration-700 transform ${
                  isActive 
                    ? 'opacity-100 scale-100 z-10 glow-primary' 
                    : isPrev
                    ? 'opacity-60 scale-90 -translate-x-72 z-0'
                    : isNext  
                    ? 'opacity-60 scale-90 translate-x-72 z-0'
                    : 'opacity-0 scale-75'
                }`}
              >
                <CardContent className="p-8 max-w-md">
                  <div className="mb-6">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-accent text-xl animate-twinkle" style={{ animationDelay: `${i * 0.2}s` }}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <p className="text-lg italic text-foreground/90 leading-relaxed mb-6">
                      "{testimonial.text}"
                    </p>
                  </div>
                  
                  <div className="border-t border-primary/20 pt-6">
                    <h4 className="font-display font-bold text-primary mb-1">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {testimonial.location}
                    </p>
                    <p className="text-xs text-accent/80 font-medium">
                      Guided by {testimonial.planet}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Navigation Dots */}
        <div className="flex justify-center space-x-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary glow-primary scale-125'
                  : 'bg-primary/30 hover:bg-primary/60'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;