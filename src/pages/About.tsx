import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Heart, Award } from 'lucide-react';
import gymInterior from '@/assets/gym-interior-1.jpg';
import trainer from '@/assets/trainer.jpg';

const About = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              About Us
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mt-4">
              OUR <span className="text-gradient-gold">STORY</span>
            </h1>
            <p className="text-muted-foreground text-lg mt-6">
              BodyFitness was founded with a simple mission: to create a premium fitness environment 
              that inspires transformation and builds community.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src={gymInterior}
                alt="BodyFitness gym interior"
                className="rounded-lg shadow-card"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-lg shadow-gold hidden md:block">
                <span className="font-display text-4xl text-primary-foreground">Since 2015</span>
              </div>
            </div>
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">
                RESULTS-DRIVEN <span className="text-gradient-gold">TRAINING</span>
              </h2>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Located in the heart of Cavalry Ground, Lahore Cantt, BodyFitness has been the 
                go-to destination for fitness enthusiasts who demand excellence. Our state-of-the-art 
                facility combines modern equipment with expert guidance to help you achieve your goals.
              </p>
              <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
                We believe that fitness is not just about physical transformation—it's about building 
                confidence, discipline, and a lifestyle that lasts. Whether you're a beginner or a 
                seasoned athlete, our team is here to support your journey every step of the way.
              </p>
              <div className="mt-8 p-6 bg-gradient-card rounded-lg gold-border">
                <p className="text-foreground font-medium">Average Member Visit Time</p>
                <p className="text-primary font-display text-3xl mt-2">45 min to 1.5 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              OUR <span className="text-gradient-gold">VALUES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Results Focused',
                description: 'Every program is designed to deliver measurable results. We track progress and adjust for optimal outcomes.',
              },
              {
                icon: Heart,
                title: 'Member First',
                description: 'Our members are our priority. From personalized attention to flexible schedules, we put you first.',
              },
              {
                icon: Award,
                title: 'Excellence Always',
                description: 'We maintain the highest standards in equipment, cleanliness, and training methodologies.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-gradient-card p-8 rounded-lg gold-border text-center shadow-card">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-foreground">
                EXPERT <span className="text-gradient-gold">TRAINERS</span>
              </h2>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Our certified trainers bring years of experience and a passion for helping others 
                succeed. They'll design personalized programs, teach proper form, and keep you 
                motivated throughout your fitness journey.
              </p>
              <Button variant="gold" size="lg" className="mt-8" asChild>
                <Link to="/services">
                  View Our Services
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
            <div>
              <img
                src={trainer}
                alt="Personal training at BodyFitness"
                className="rounded-lg shadow-card"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
