import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Dumbbell, Heart, Users, Zap, Check, ArrowRight } from 'lucide-react';
import trainer from '@/assets/trainer.jpg';
import cardio from '@/assets/cardio-area.jpg';
import strength from '@/assets/strength-zone.jpg';

const services = [
  {
    icon: Dumbbell,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified trainers who create customized programs for your specific goals.',
    image: trainer,
    features: ['Customized workout plans', 'Form correction', 'Nutrition guidance', 'Progress tracking'],
  },
  {
    icon: Zap,
    title: 'Strength Training',
    description: 'Build muscle and increase strength with our comprehensive free weights and machine equipment.',
    image: strength,
    features: ['Free weights area', 'Cable machines', 'Power racks', 'Olympic lifting platforms'],
  },
  {
    icon: Heart,
    title: 'Cardio Zone',
    description: 'State-of-the-art cardio equipment to improve your endurance and burn calories effectively.',
    image: cardio,
    features: ['Treadmills', 'Ellipticals', 'Stationary bikes', 'Rowing machines'],
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'Energizing group sessions led by expert instructors in a motivating environment.',
    image: null,
    features: ['HIIT Classes', 'Spinning', 'Yoga Sessions', 'Core Training'],
  },
];

const membershipPlans = [
  {
    name: 'Monthly',
    price: 'PKR ___',
    period: '/month',
    description: 'Flexible month-to-month membership',
    features: ['Full gym access', 'Locker facilities', 'Open till 12 AM', 'Basic fitness assessment'],
    popular: false,
  },
  {
    name: 'Quarterly',
    price: 'PKR ___',
    period: '/3 months',
    description: 'Commit for better results',
    features: ['Everything in Monthly', '1 Free PT session', 'Priority booking', 'Diet consultation'],
    popular: true,
  },
  {
    name: 'Yearly',
    price: 'PKR ___',
    period: '/year',
    description: 'Best value for dedicated members',
    features: ['Everything in Quarterly', '4 Free PT sessions', 'Free merchandise', 'VIP locker'],
    popular: false,
  },
];

const Services = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              Our Services
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mt-4">
              TRAIN <span className="text-gradient-gold">YOUR WAY</span>
            </h1>
            <p className="text-muted-foreground text-lg mt-6">
              From personal training to group classes, we offer comprehensive fitness solutions 
              tailored to your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-lg shadow-card w-full aspect-[4/3] object-cover"
                    />
                  ) : (
                    <div className="rounded-lg bg-gradient-card gold-border aspect-[4/3] flex items-center justify-center shadow-card">
                      <service.icon className="w-32 h-32 text-primary/30" />
                    </div>
                  )}
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl text-foreground">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground text-lg mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-primary" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-24 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              Pricing
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mt-4">
              MEMBERSHIP <span className="text-gradient-gold">PLANS</span>
            </h2>
            <p className="text-muted-foreground text-lg mt-4">
              Contact us for current pricing and special offers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {membershipPlans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-gradient-card rounded-lg p-8 shadow-card relative ${
                  plan.popular ? 'gold-border gold-glow' : 'border border-border'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className="text-center">
                  <h3 className="font-display text-2xl text-foreground">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="font-display text-4xl text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'gold' : 'goldOutline'}
                  className="w-full mt-8"
                  asChild
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-card rounded-2xl p-12 gold-border shadow-card text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-foreground">
              NOT SURE WHERE TO START?
            </h2>
            <p className="text-muted-foreground text-lg mt-4">
              Book a free trial session and let our trainers help you find the perfect program.
            </p>
            <Button variant="hero" size="xl" className="mt-8" asChild>
              <Link to="/contact">
                Get Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Services;
