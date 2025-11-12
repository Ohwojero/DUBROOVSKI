"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const collections = [
  {
    id: 1,
    name: "Hydration Luxe",
    description: "Deep moisture therapy",
    price: "$89",
    image: "/luxury-moisturizer-bottle.jpg",
  },
  {
    id: 2,
    name: "Radiant Serum",
    description: "Luminosity & glow",
    price: "$129",
    image: "/serum-bottle-golden.jpg",
  },
  {
    id: 3,
    name: "Pure Cleanser",
    description: "Gentle purification",
    price: "$65",
    image: "/cleanser-bottle-minimalist.jpg",
  },
  {
    id: 4,
    name: "Night Elixir",
    description: "Overnight rejuvenation",
    price: "$145",
    image: "/night-cream-luxury-bottle.jpg",
  },
]

export default function FeaturedCollections() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="subheading-luxury text-foreground mb-4">Our Signature Lines</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Carefully curated formulations for discerning skin</p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 -mx-4 px-4"
            style={{ scrollBehavior: "smooth" }}
          >
            {collections.map((item) => (
              <div key={item.id} className="flex-shrink-0 w-72 group cursor-pointer transition-all duration-300">
                {/* Product Card */}
                <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Add to Cart Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <button className="px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90">
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-medium text-foreground mb-2">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <p className="text-xl font-semibold text-secondary">{item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            onClick={() => scroll("left")}
            className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground rounded-full p-2 hover:bg-opacity-90 transition-all z-10 hidden md:block"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-primary text-primary-foreground rounded-full p-2 hover:bg-opacity-90 transition-all z-10 hidden md:block"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <button className="text-secondary font-medium hover:text-secondary/80 transition-colors inline-flex items-center gap-2">
            View All Products
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
