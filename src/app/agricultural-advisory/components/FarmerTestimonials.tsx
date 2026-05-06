'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  id: string;
  farmerName: string;
  location: string;
  cropType: string;
  photo: string;
  photoAlt: string;
  testimonial: string;
  impact: string;
  rating: number;
  date: string;
}

interface FarmerTestimonialsProps {
  testimonials: Testimonial[];
}

const FarmerTestimonials = ({ testimonials }: FarmerTestimonialsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/3" />
          <div className="h-48 bg-muted rounded" />
        </div>
      </div>
    );
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-headline font-bold text-foreground mb-1">
            Farmer Success Stories
          </h3>
          <p className="text-sm text-muted-foreground">
            Real experiences from our agricultural community
          </p>
        </div>
        <Icon name="ChatBubbleLeftRightIcon" size={32} variant="outline" className="text-primary" />
      </div>

      <div className="relative">
        <div className="bg-muted rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-shrink-0">
              <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-primary mx-auto lg:mx-0">
                <AppImage
                  src={currentTestimonial.photo}
                  alt={currentTestimonial.photoAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">
                    {currentTestimonial.farmerName}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="MapPinIcon" size={14} variant="outline" />
                    <span>{currentTestimonial.location}</span>
                    <span>•</span>
                    <span>{currentTestimonial.cropType}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      name="StarIcon"
                      size={16}
                      variant={i < currentTestimonial.rating ? 'solid' : 'outline'}
                      className={i < currentTestimonial.rating ? 'text-accent' : 'text-muted-foreground'}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <Icon name="QuoteIcon" size={24} variant="outline" className="text-primary mb-2" />
                <p className="text-base text-foreground leading-relaxed italic">
                  "{currentTestimonial.testimonial}"
                </p>
              </div>

              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <p className="text-xs font-semibold text-success mb-1">Impact</p>
                <p className="text-sm text-foreground">{currentTestimonial.impact}</p>
              </div>

              <p className="text-xs text-muted-foreground mt-4">{currentTestimonial.date}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={handlePrevious}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <Icon name="ChevronLeftIcon" size={20} variant="outline" />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <Icon name="ChevronRightIcon" size={20} variant="outline" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmerTestimonials;