"use client"

import { Leaf, Sparkles, Globe, Heart } from "lucide-react"

const philosophies = [
  {
    id: 1,
    title: "Purity",
    description:
      "No compromises on ingredient quality. Every formula is meticulously crafted to deliver results without harmful chemicals.",
    icon: Sparkles,
  },
  {
    id: 2,
    title: "Sustainability",
    description:
      "Our commitment to the planet is unwavering. Sustainable sourcing, eco-conscious packaging, and ethical practices.",
    icon: Leaf,
  },
  {
    id: 3,
    title: "Inclusivity",
    description: "Beauty transcends boundaries. Our products are formulated for all skin types, tones, and conditions.",
    icon: Globe,
  },
  {
    id: 4,
    title: "Compassion",
    description:
      "We care deeply about your skin health and wellbeing. Every product is dermatologist-tested and cruelty-free.",
    icon: Heart,
  },
]

export default function PhilosophyCards() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="subheading-luxury text-foreground mb-4">Our Philosophy</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The values that guide every decision we make</p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {philosophies.map((philosophy) => {
            const Icon = philosophy.icon
            return (
              <div
                key={philosophy.id}
                className="group bg-card rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-border hover:border-secondary"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif font-medium text-foreground mb-4">{philosophy.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">{philosophy.description}</p>

                {/* Accent Line */}
                <div className="mt-6 w-8 h-0.5 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
