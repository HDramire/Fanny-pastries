import { Button } from "@/components/ui/button";

const AboutSection = () => {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <span className="text-primary text-sm tracking-[0.2em] uppercase font-medium">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mt-3 mb-6">
              A Tradition of
              <span className="block italic text-primary">Excellence</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                For over three generations, our family has been dedicated to the craft of 
                artisan baking. What started as a small corner bakery has grown into a 
                beloved destination for those who appreciate the art of traditional baking.
              </p>
              <p>
                We believe in slow fermentation, quality ingredients, and the magic that 
                happens when flour, water, salt, and time come together. Every product 
                that leaves our ovens carries the warmth of our passion.
              </p>
            </div>
            <div className="mt-8">
              <Button variant="default" size="lg">
                Learn More About Us
              </Button>
            </div>
          </div>

          {/* Right - Stats */}
          <div 
            className="grid grid-cols-2 gap-6 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            {[
              { number: "50+", label: "Years of Tradition" },
              { number: "30+", label: "Daily Fresh Items" },
              { number: "100%", label: "Natural Ingredients" },
              { number: "4AM", label: "We Start Baking" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="bg-background rounded-2xl p-8 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="font-serif text-4xl md:text-5xl text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
