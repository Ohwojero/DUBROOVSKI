"use client"

import { useState } from "react"
import { BookOpen, Sparkles, Droplets } from "lucide-react"

const treatments = [
  {
    id: 1,
    title: "Facial Therapy",
    description: "Intensive facial treatment designed to rejuvenate and revitalize your skin.",
    icon: Sparkles,
    fullDescription:
      "Our signature facial therapy combines advanced techniques with premium products for visible radiance.",
  },
  {
    id: 2,
    title: "Hydration Boost",
    description: "Deep moisture therapy for dehydrated and sensitive skin types.",
    icon: Droplets,
    fullDescription: "Infuse your skin with intensive hydration using our proprietary serum complex.",
  },
  {
    id: 3,
    title: "Skin Glow Ritual",
    description: "Complete transformation for luminous, glowing skin.",
    icon: BookOpen,
    fullDescription: "Experience our three-step luminosity ritual that leaves skin glowing from within.",
  },
]

export default function TreatmentsSection() {
  const [flipped, setFlipped] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="subheading-luxury text-foreground mb-4">Treatments & Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our signature treatments designed for every skin type
          </p>
        </div>

        {/* Flip Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {treatments.map((treatment) => {
            const Icon = treatment.icon
            return (
              <div
                key={treatment.id}
                className="h-80 cursor-pointer perspective"
                onClick={() => setFlipped(flipped === treatment.id ? null : treatment.id)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 transform-gpu ${
                    flipped === treatment.id ? "scale-y-[-1]" : ""
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: flipped === treatment.id ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div
                    className="absolute w-full h-full bg-card rounded-lg shadow-lg p-8 flex flex-col items-center justify-center text-center border border-border"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <Icon className="w-16 h-16 text-secondary mb-4" />
                    <h3 className="text-2xl font-serif font-light text-foreground mb-3">{treatment.title}</h3>
                    <p className="text-sm text-muted-foreground">{treatment.description}</p>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute w-full h-full bg-secondary rounded-lg shadow-lg p-8 flex flex-col items-center justify-center text-center border border-border"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <p className="text-secondary-foreground font-medium mb-4">{treatment.fullDescription}</p>
                    <button className="px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg border-2 border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
