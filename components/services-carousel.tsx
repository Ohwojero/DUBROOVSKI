"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Facial Transformation",
    description: "Advanced facial therapy combining techniques with premium serums",
    image: "/facial-treatment-spa.jpg",
  },
  {
    id: 2,
    title: "Hydration Ritual",
    description: "Deep moisture infusion treatment for all skin types",
    image: "/hydrating-serum-product.jpg",
  },
  {
    id: 3,
    title: "Glow Enhancement",
    description: "Luminosity treatment for radiant, glowing skin",
    image: "/service-facial-glow.jpg",
  },
  {
    id: 4,
    title: "Anti-Aging Therapy",
    description: "Intensive rejuvenation treatment targeting fine lines",
    image: "/anti-aging-cream-premium.jpg",
  },
]

export default function ServicesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="subheading-luxury text-foreground mb-4">Service Showcase</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Transform your skin with our signature treatments</p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div ref={scrollRef} className="flex gap-6 overflow-x-auto scroll-smooth pb-4 -mx-4 px-4">
            {services.map((service) => (
              <div key={service.id} className="flex-shrink-0 w-96 group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Controls */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-6 top-1/3 bg-primary text-primary-foreground rounded-full p-2 hover:bg-opacity-90 transition-all hidden md:block z-10"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute -right-6 top-1/3 bg-primary text-primary-foreground rounded-full p-2 hover:bg-opacity-90 transition-all hidden md:block z-10"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
