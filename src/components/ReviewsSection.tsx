import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ahmed Khan',
    rating: 5,
    text: 'Best gym in Cavalry Ground! Modern equipment and the trainers really know their stuff. The late night hours are perfect for my schedule.',
    source: 'Google',
  },
  {
    name: 'Sara Malik',
    rating: 5,
    text: 'Clean, well-maintained, and the staff is incredibly helpful. I\'ve seen amazing results in just 3 months!',
    source: 'Facebook',
  },
  {
    name: 'Hassan Ali',
    rating: 4,
    text: 'Great atmosphere for working out. The personal training sessions are worth every penny. Highly recommend!',
    source: 'Google',
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mt-4">
            WHAT OUR <span className="text-gradient-gold">MEMBERS</span> SAY
          </h2>
          <div className="flex items-center justify-center gap-8 mt-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
              <span className="text-foreground font-medium">4.5</span>
              <span className="text-muted-foreground text-sm">(141+ reviews)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gradient-card p-8 rounded-lg gold-border shadow-card relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? 'text-primary fill-primary'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between">
                <span className="text-foreground font-medium">{review.name}</span>
                <span className="text-primary text-sm">{review.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
