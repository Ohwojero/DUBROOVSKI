"use client"

import { useEffect, useRef, useState } from "react"

interface StoryItem {
  id: number
  title: string
  content: string
  alignment: "left" | "right"
  image: string
}

const stories: StoryItem[] = [
  {
    id: 1,
    title: "Our Heritage",
    content:
      "Born from a passion for global beauty, Dubroovski emerged as a vision to create skincare that celebrates every shade and texture of skin. Our founder's journey across five continents inspired a revolution in luxury skincare.",
    alignment: "left",
    image: "/d1.jpg",
  },
  {
    id: 2,
    title: "Our Philosophy",
    content:
      "We believe beauty is universal. Every product is crafted with intention, combining scientific innovation with natural ingredients sourced from the world's most pristine regions.",
    alignment: "right",
    image: "/d2.jpg",
  },
  {
    id: 3,
    title: "Our Commitment",
    content:
      "Sustainability isn't just a buzzword—it's our foundation. From eco-conscious packaging to ethical sourcing, every decision reflects our commitment to the planet and future generations.",
    alignment: "left",
    image: "/d3.jpg",
  },
]

export default function StorySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto space-y-20">
        {stories.map((story, index) => (
          <StoryItem key={story.id} story={story} index={index} />
        ))}
      </div>
    </section>
  )
}

function StoryItem({ story, index }: { story: StoryItem; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const isLeft = story.alignment === "left"

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-2 gap-12 items-center ${isLeft ? "md:grid-flow-col" : "md:grid-flow-col-dense"}`}
    >
      {/* Image */}
      <div
        className={`transition-all duration-700 ${
          isVisible ? "opacity-100 translate-x-0" : isLeft ? "opacity-0 -translate-x-12" : "opacity-0 translate-x-12"
        }`}
      >
        <img
          src={story.image || "/placeholder.svg"}
          alt={story.title}
          className="w-full h-80 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Text */}
      <div
        className={`transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-x-0" : isLeft ? "opacity-0 translate-x-12" : "opacity-0 -translate-x-12"
        }`}
      >
        <h2 className="subheading-luxury text-foreground mb-6">{story.title}</h2>
        <p className="text-lg text-foreground/80 leading-relaxed mb-6">{story.content}</p>
        <div className="w-12 h-1 bg-secondary rounded-full"></div>
      </div>
    </div>
  )
}
