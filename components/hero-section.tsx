"use client"

import { useEffect, useState } from "react"
import { ChevronRight } from "lucide-react"

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative w-full min-h-screen overflow-hidden pt-20 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-background to-stone-200 dark:from-dark-forest/20 dark:via-background dark:to-stone-200/10">
        <img
          src="/luxury-skincare-product-elegant-minimalist.jpg"
          alt="Premium skincare hero"
          className="w-full h-full object-cover opacity-30 dark:opacity-20"
        />
        {/* Gradient overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Main Headline */}
        <h1
          className={`heading-luxury text-foreground mb-6 transition-all duration-700 ${
            isLoaded ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          Reveal Your Radiant Skin
        </h1>

        {/* Accent Subheading */}
        <p
          className={`text-2xl md:text-3xl font-serif font-light text-primary mb-6 transition-all duration-700 delay-100 ${
            isLoaded ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          Luxury skincare crafted for every complexion
        </p>

        {/* Description */}
        <p
          className={`text-lg text-muted-foreground max-w-2xl mx-auto mb-12 transition-all duration-700 delay-200 ${
            isLoaded ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          Discover our internationally-acclaimed collection of premium skincare solutions, formulated with the finest
          botanical ingredients and cutting-edge science.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-300 ${
            isLoaded ? "animate-fade-up" : "opacity-0 translate-y-8"
          }`}
        >
          <button className="px-8 py-3 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-gold-dark transition-all duration-300 hover:shadow-lg group inline-flex items-center justify-center gap-2">
            Explore Shop
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-3 rounded-lg font-medium border-2 border-secondary text-secondary hover:bg-secondary hover:text-background transition-all duration-300 dark:border-accent dark:text-accent dark:hover:bg-accent dark:hover:text-foreground">
            Book Consultation
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="text-center text-muted-foreground text-sm mb-2">Scroll to discover</div>
        <div className="text-primary text-2xl animate-bounce">↓</div>
      </div>
    </section>
  )
}
