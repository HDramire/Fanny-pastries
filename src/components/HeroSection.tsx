import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bakery.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Freshly baked artisanal bread and croissants"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <span 
          className="inline-block text-primary-foreground/90 text-sm tracking-[0.3em] uppercase mb-4 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Artisan Bakery
        </span>
        
        <h1 
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          Baked with
          <span className="block italic text-primary-foreground/90">Love & Passion</span>
        </h1>
        
        <p 
          className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          Discover the art of traditional baking. Every loaf tells a story, 
          every pastry is crafted with care using time-honored recipes.
        </p>
        
        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in"
          style={{ animationDelay: "0.8s" }}
        >
          <Button variant="hero" size="xl">
            Explore Our Menu
          </Button>
          <Button 
            variant="outline" 
            size="xl"
            className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            Our Story
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary-foreground/70 rounded-full mt-2 animate-float" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
