import { Clock, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl mb-4">The Bakery</h3>
            <p className="text-primary-foreground/70 leading-relaxed">
              Crafting artisan breads and pastries with love since 1974. 
              Every bite tells our story.
            </p>
          </div>

          {/* Hours */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Hours</h4>
            </div>
            <div className="space-y-2 text-primary-foreground/70">
              <p>Monday - Friday: 7AM - 7PM</p>
              <p>Saturday: 8AM - 6PM</p>
              <p>Sunday: 8AM - 3PM</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              <h4 className="font-semibold">Visit Us</h4>
            </div>
            <div className="space-y-2 text-primary-foreground/70">
              <p>123 Baker Street</p>
              <p>San Francisco, CA 94102</p>
              <div className="flex items-center gap-2 mt-4">
                <Phone className="w-4 h-4" />
                <span>(415) 555-0123</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/50 text-sm">
          <p>&copy; {new Date().getFullYear()} The Bakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
