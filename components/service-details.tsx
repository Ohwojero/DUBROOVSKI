"use client"

import { useState } from "react"
import { Clock, Users, Star, ChevronDown } from "lucide-react"

interface ServiceDetail {
  id: number
  title: string
  duration: string
  capacity: string
  rating: number
  price: string
  description: string
  benefits: string[]
}

const serviceDetails: ServiceDetail[] = [
  {
    id: 1,
    title: "Luxury Facial Therapy",
    duration: "90 minutes",
    capacity: "1 person",
    rating: 5.0,
    price: "$299",
    description:
      "Our signature facial combines advanced skincare techniques with premium serums and masks. Personalized for your skin type and concerns.",
    benefits: [
      "Deep cleansing and exfoliation",
      "Targeted serum application",
      "Hydrating mask treatment",
      "Facial massage and lymphatic drainage",
      "SPF protection",
    ],
  },
  {
    id: 2,
    title: "Hydration Boost Treatment",
    duration: "60 minutes",
    capacity: "1 person",
    rating: 4.9,
    price: "$199",
    description:
      "Intensive hydration therapy using our exclusive hydrating complex. Perfect for dehydrated and sensitive skin.",
    benefits: [
      "Moisture infusion serum",
      "Hydrating face mask",
      "Neck and décolletage treatment",
      "Moisturizer application",
      "Aftercare guidance",
    ],
  },
  {
    id: 3,
    title: "Radiant Glow Ritual",
    duration: "75 minutes",
    capacity: "1-2 people",
    rating: 5.0,
    price: "$249",
    description: "Complete skin transformation with luminosity-enhancing treatments. Achieve that coveted glow.",
    benefits: [
      "Brightening cleanse",
      "Radiance-boosting serum",
      "Luminous face mask",
      "Under-eye treatment",
      "Glow finisher spray",
    ],
  },
]

export default function ServiceDetails() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="subheading-luxury text-foreground mb-4">Our Services</h2>
          <p className="text-muted-foreground">Each treatment is customized to your unique skin needs</p>
        </div>

        {/* Service Cards */}
        <div className="space-y-4">
          {serviceDetails.map((service) => (
            <div
              key={service.id}
              className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(expandedId === service.id ? null : service.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1 text-left">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">{service.title}</h3>

                  {/* Quick Info */}
                  <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {service.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {service.capacity}
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-secondary text-secondary" />
                      {service.rating}
                    </div>
                    <div className="text-secondary font-semibold">{service.price}</div>
                  </div>
                </div>

                {/* Expand Icon */}
                <ChevronDown
                  className={`w-5 h-5 ml-4 transition-transform ${expandedId === service.id ? "rotate-180" : ""}`}
                />
              </button>

              {/* Expanded Content */}
              {expandedId === service.id && (
                <div className="border-t border-border p-6 bg-muted/30 animate-fade-up">
                  <p className="text-foreground mb-6">{service.description}</p>

                  {/* Benefits */}
                  <div className="mb-6">
                    <h4 className="font-serif font-medium text-foreground mb-4">What&apos;s Included:</h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0"></span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <button className="px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90">
                    Book Appointment
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
