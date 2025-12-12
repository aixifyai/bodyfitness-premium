import gymInterior from '@/assets/gym-interior-1.jpg';
import trainer from '@/assets/trainer.jpg';
import cardio from '@/assets/cardio-area.jpg';
import strength from '@/assets/strength-zone.jpg';

const images = [
  { src: gymInterior, alt: 'Premium gym interior with modern equipment' },
  { src: trainer, alt: 'Personal training session' },
  { src: cardio, alt: 'State-of-the-art cardio area' },
  { src: strength, alt: 'Strength training zone' },
];

const GallerySection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Our Facility
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mt-4">
            EXPERIENCE <span className="text-gradient-gold">EXCELLENCE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg group aspect-[4/3]"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-foreground font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
