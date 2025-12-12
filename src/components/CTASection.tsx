import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-gradient-card rounded-2xl p-12 md:p-16 gold-border shadow-card text-center max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl text-foreground">
            READY TO <span className="text-gradient-gold">TRANSFORM?</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
            Join BodyFitness today and start your journey to a healthier, stronger you. 
            Get your free trial and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Join Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/contact">Book a Visit</Link>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-8">
            📍 69, 2nd Floor, Main Commercial Area, Cavalry Ground, Lahore Cantt
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
