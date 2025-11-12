"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface TeamMember {
  id: number
  name: string
  role: string
  bio: string
  image: string
  expertise: string[]
}

const team: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Maria Rossi",
    role: "Founder & Chief Formulator",
    bio: "With 20 years in cosmetic science, Maria revolutionized skincare through her dedication to ingredient purity and global inclusivity.",
    image: "/team-expert-dermatologist.jpg",
    expertise: ["Formulation", "Innovation", "Sustainability"],
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Head of Research",
    bio: "Leading our R&D efforts, Sarah combines clinical dermatology expertise with cutting-edge skincare research.",
    image: "/facial-treatment-spa.jpg",
    expertise: ["Dermatology", "Clinical Research", "Skincare Science"],
  },
  {
    id: 3,
    name: "James Williams",
    role: "Sustainability Officer",
    bio: "James ensures every aspect of our business aligns with our environmental and ethical commitments.",
    image: "/sustainability-eco-friendly.jpg",
    expertise: ["Sustainability", "Ethics", "Supply Chain"],
  },
  {
    id: 4,
    name: "Amara Okafor",
    role: "Global Beauty Consultant",
    bio: "Amara brings diverse global perspectives to product development, ensuring inclusivity across all skin types.",
    image: "/hero-skincare-lifestyle.jpg",
    expertise: ["Diversity", "Global Trends", "Consumer Insights"],
  },
]

export default function TeamGallery() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="subheading-luxury text-foreground mb-4">Meet Our Experts</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The visionary team behind Dubroovski</p>
          </div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.id} onClick={() => setSelectedMember(member)} className="group cursor-pointer">
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-lg mb-6 h-64">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-sm">View Profile</p>
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-serif text-lg font-medium text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-secondary font-medium mb-3">{member.role}</p>
                <p className="text-xs text-muted-foreground line-clamp-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col md:flex-row gap-8 p-8">
              {/* Image */}
              <div className="md:w-1/3 flex-shrink-0">
                <img
                  src={selectedMember.image || "/placeholder.svg"}
                  alt={selectedMember.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              {/* Profile Details */}
              <div className="md:w-2/3">
                <h2 className="text-2xl font-serif font-medium text-foreground mb-2">{selectedMember.name}</h2>
                <p className="text-secondary font-medium mb-4">{selectedMember.role}</p>
                <p className="text-foreground mb-6 leading-relaxed">{selectedMember.bio}</p>

                {/* Expertise Tags */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.expertise.map((skill, i) => (
                      <span
                        key={i}
                        className="inline-block bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
