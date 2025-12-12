import { Dumbbell, Users, Clock, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    description: 'State-of-the-art machines and free weights for every fitness level.',
  },
  {
    icon: Users,
    title: 'Experienced Trainers',
    description: 'Certified professionals to guide your fitness journey.',
  },
  {
    icon: CreditCard,
    title: 'Affordable Packages',
    description: 'Flexible membership plans that fit your budget.',
  },
  {
    icon: Clock,
    title: 'Open Till 12 AM',
    description: 'Late-night access for your convenience.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mt-4">
            THE BODYFITNESS <span className="text-gradient-gold">ADVANTAGE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-gradient-card p-8 rounded-lg gold-border hover:border-primary/50 transition-all duration-300 group shadow-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-card rounded-lg p-8 gold-border shadow-card">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-foreground font-medium">Popular Hours</p>
                <p className="text-muted-foreground text-sm">Usually not busy around 5 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-foreground font-medium">Average Visit Time</p>
                <p className="text-muted-foreground text-sm">45 min to 1.5 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
