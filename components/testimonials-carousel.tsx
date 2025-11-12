"use client"

import { useEffect, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "New York, USA",
    quote: "Dubroovski has completely transformed my skincare routine. My skin has never felt more radiant.",
    rating: 5,
    flag: "🇺🇸",
  },
  {
    id: 2,
    name: "Emma Dubois",
    location: "Paris, France",
    quote: "The quality and elegance of these products is unmatched. Pure luxury in every drop.",
    rating: 5,
    flag: "🇫🇷",
  },
  {
    id: 3,
    name: "Akira Tanaka",
    location: "Tokyo, Japan",
    quote: "Exceptional attention to detail and premium formulations. Worth every penny.",
    rating: 5,
    flag: "🇯🇵",
  },
  {
    id: 4,
    name: "Lucia Santos",
    location: "São Paulo, Brazil",
    quote: "My sensitive skin finally found its perfect match. Highly recommend!",
    rating: 5,
    flag: "🇧🇷",
  },
  {
    id: 5,
    name: "Amelia Chen",
    location: "Singapore",
    quote: "The serums are incredible. Visible results within two weeks of use.",
    rating: 5,
    flag: "🇸🇬",
  },
]

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="subheading-luxury text-foreground mb-4">Loved by Clients Around the World</h2>
          <p className="text-muted-foreground">Real stories from our global skincare community</p>
        </div>

        {/* Auto-Scrolling Carousel */}
        <div className="flex overflow-x-auto gap-6 scroll-smooth pb-4 -mx-4 px-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`flex-shrink-0 w-80 transition-all duration-500 ${
                index === currentIndex ? "opacity-100 scale-100" : "opacity-60 scale-95"
              }`}
            >
              <div className="bg-card rounded-lg shadow-lg p-8 h-full border border-border hover:shadow-xl transition-shadow">
                {/* Header with Flag and Stars */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-foreground">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span>{testimonial.flag}</span>
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground italic">&quot;{testimonial.quote}&quot;</p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? "bg-secondary w-8" : "bg-muted hover:bg-muted-foreground"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
