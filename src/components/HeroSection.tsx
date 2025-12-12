import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-gym.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium gym training facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Premium Training Facility
            </span>
          </div>
          
          <h1 className="animate-fade-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <span className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground block leading-none">
              TRANSFORM
            </span>
            <span className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground block leading-none">
              YOUR <span className="text-gradient-gold">BODY</span>
            </span>
            <span className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground block leading-none">
              WITH US
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-xl animate-fade-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            Premium training facility in Cavalry Ground, Lahore Cantt. Experience world-class equipment, expert trainers, and a community committed to excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fade-up opacity-0" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Join Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/contact">Get Free Trial</Link>
            </Button>
          </div>

          <div className="flex items-center gap-8 mt-12 animate-fade-up opacity-0" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
            <div className="text-center">
              <span className="font-display text-4xl text-primary">4.5★</span>
              <p className="text-muted-foreground text-sm mt-1">141+ Google Reviews</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <span className="font-display text-4xl text-primary">4.6★</span>
              <p className="text-muted-foreground text-sm mt-1">Facebook Rating</p>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block" />
            <div className="text-center hidden sm:block">
              <span className="font-display text-4xl text-primary">12AM</span>
              <p className="text-muted-foreground text-sm mt-1">Open Till Late</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
