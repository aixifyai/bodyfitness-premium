import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Star, Quote, ThumbsUp } from 'lucide-react';

const googleReviews = [
  {
    name: 'Ahmed Khan',
    rating: 5,
    date: '2 weeks ago',
    text: 'Best gym in Cavalry Ground! Modern equipment and the trainers really know their stuff. The late night hours are perfect for my schedule. Highly recommend to anyone serious about fitness.',
  },
  {
    name: 'Fatima Zahra',
    rating: 5,
    date: '1 month ago',
    text: 'Amazing atmosphere! The staff is super friendly and helpful. I\'ve been coming here for 6 months and the results speak for themselves. Clean, well-maintained, and never too crowded.',
  },
  {
    name: 'Hassan Ali',
    rating: 4,
    date: '1 month ago',
    text: 'Great gym with excellent equipment. Personal training sessions are worth every penny. The only reason for 4 stars is parking can be tricky during peak hours.',
  },
  {
    name: 'Sara Malik',
    rating: 5,
    date: '2 months ago',
    text: 'Clean, well-maintained, and the staff is incredibly helpful. I\'ve seen amazing results in just 3 months! The group classes are fantastic.',
  },
  {
    name: 'Omar Farooq',
    rating: 5,
    date: '2 months ago',
    text: 'Professional environment with top-notch equipment. The trainers know what they\'re doing. Worth every rupee!',
  },
  {
    name: 'Ayesha Siddiqui',
    rating: 4,
    date: '3 months ago',
    text: 'Good gym with variety of equipment. Love the late night hours. Staff is polite and helpful. Would recommend for anyone in Cavalry Ground area.',
  },
];

const Reviews = () => {
  const averageRating = 4.5;
  const totalReviews = 141;

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              Testimonials
            </span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mt-4">
              MEMBER <span className="text-gradient-gold">REVIEWS</span>
            </h1>
            <p className="text-muted-foreground text-lg mt-6">
              See what our members have to say about their experience at BodyFitness.
            </p>
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Google Reviews */}
              <div className="bg-gradient-card rounded-lg p-8 gold-border shadow-card text-center">
                <div className="flex items-center justify-center gap-2 text-primary mb-4">
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="font-display text-2xl">Google</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${
                        i < Math.floor(averageRating) ? 'text-primary fill-primary' : 'text-primary/30'
                      }`}
                    />
                  ))}
                </div>
                <p className="font-display text-5xl text-foreground">{averageRating}</p>
                <p className="text-muted-foreground mt-2">{totalReviews}+ reviews</p>
              </div>

              {/* Facebook Reviews */}
              <div className="bg-gradient-card rounded-lg p-8 gold-border shadow-card text-center">
                <div className="flex items-center justify-center gap-2 text-primary mb-4">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-display text-2xl">Facebook</span>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${
                        i < Math.floor(4.6) ? 'text-primary fill-primary' : 'text-primary/30'
                      }`}
                    />
                  ))}
                </div>
                <p className="font-display text-5xl text-foreground">4.6</p>
                <p className="text-muted-foreground mt-2">Recommended</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {googleReviews.map((review, index) => (
              <div key={index} className="bg-gradient-card rounded-lg p-6 gold-border shadow-card relative">
                <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'text-primary fill-primary' : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">"{review.text}"</p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="text-foreground font-medium">{review.name}</p>
                    <p className="text-muted-foreground text-sm">{review.date}</p>
                  </div>
                  <ThumbsUp className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              View all reviews on Google
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Reviews;
