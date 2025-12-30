import croissantImage from "@/assets/croissant.jpg";
import sourdoughImage from "@/assets/sourdough.jpg";
import cookiesImage from "@/assets/cookies.jpg";
import cinnamonRollsImage from "@/assets/cinnamon-rolls.jpg";

const featuredItems = [
  {
    name: "Butter Croissant",
    description: "Flaky, golden layers of pure buttery bliss",
    image: croissantImage,
    price: "$4.50",
  },
  {
    name: "Artisan Sourdough",
    description: "48-hour fermented with our century-old starter",
    image: sourdoughImage,
    price: "$8.00",
  },
  {
    name: "Chocolate Chip Cookies",
    description: "Crisp edges, gooey center, pure comfort",
    image: cookiesImage,
    price: "$3.00",
  },
  {
    name: "Cinnamon Rolls",
    description: "Warm swirls topped with cream cheese frosting",
    image: cinnamonRollsImage,
    price: "$5.50",
  },
];

const FeaturedSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm tracking-[0.2em] uppercase font-medium">
            Fresh Daily
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mt-3 mb-4">
            Our Favorites
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Each creation is handcrafted every morning using the finest ingredients 
            and traditional techniques passed down through generations.
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredItems.map((item, index) => (
            <div
              key={item.name}
              className="group cursor-pointer opacity-0 animate-fade-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-5 bg-card shadow-card group-hover:shadow-card-hover transition-all duration-500">
                <div className="aspect-square">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-primary font-semibold">{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="text-center px-2">
                <h3 className="font-serif text-xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
