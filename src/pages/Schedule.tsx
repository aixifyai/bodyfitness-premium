import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Clock, Info } from 'lucide-react';

const schedule = [
  { day: 'Monday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Tuesday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Wednesday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Thursday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Friday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Saturday', hours: '6:00 AM - 12:00 AM', status: 'open' },
  { day: 'Sunday', hours: '6:00 AM - 12:00 AM', status: 'open' },
];

const peakHours = [
  { time: '6:00 AM - 8:00 AM', level: 'Moderate', color: 'bg-yellow-500' },
  { time: '8:00 AM - 12:00 PM', level: 'Light', color: 'bg-green-500' },
  { time: '12:00 PM - 4:00 PM', level: 'Light', color: 'bg-green-500' },
  { time: '4:00 PM - 5:00 PM', level: 'Light', color: 'bg-green-500' },
  { time: '5:00 PM - 8:00 PM', level: 'Peak', color: 'bg-red-500' },
  { time: '8:00 PM - 12:00 AM', level: 'Moderate', color: 'bg-yellow-500' },
];

const Schedule = () => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              Schedule
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mt-4">
              OPENING <span className="text-gradient-gold">HOURS</span>
            </h1>
            <p className="text-muted-foreground text-lg mt-6">
              We're open every day until midnight to fit your busy schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-card rounded-lg gold-border shadow-card overflow-hidden">
              <div className="p-6 border-b border-border flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-foreground">Weekly Schedule</h2>
                  <p className="text-muted-foreground text-sm">Open 7 days a week</p>
                </div>
              </div>
              <div className="divide-y divide-border">
                {schedule.map((item) => (
                  <div
                    key={item.day}
                    className={`flex items-center justify-between p-6 ${
                      item.day === today ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {item.day === today && (
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      )}
                      <span className={`text-lg ${item.day === today ? 'text-primary font-semibold' : 'text-foreground'}`}>
                        {item.day}
                        {item.day === today && <span className="text-sm text-muted-foreground ml-2">(Today)</span>}
                      </span>
                    </div>
                    <span className="text-foreground font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Peak Hours */}
            <div className="mt-12 bg-gradient-card rounded-lg gold-border shadow-card overflow-hidden">
              <div className="p-6 border-b border-border flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Info className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl text-foreground">Crowd Levels</h2>
                  <p className="text-muted-foreground text-sm">Plan your visit for the best experience</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {peakHours.map((item) => (
                  <div key={item.time} className="flex items-center justify-between">
                    <span className="text-foreground">{item.time}</span>
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="text-muted-foreground text-sm w-20">{item.level}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-border bg-primary/5">
                <p className="text-center text-foreground">
                  <span className="text-primary font-medium">Pro Tip:</span> Usually not busy around 5 PM!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Schedule;
