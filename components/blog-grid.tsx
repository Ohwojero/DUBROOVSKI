"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

interface BlogPost {
  id: number
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  image: string
  readTime: string
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Science Behind Serums: Why They Work",
    excerpt:
      "Discover how serums penetrate deep into the skin to deliver powerful active ingredients and transform your skincare routine.",
    category: "Ingredients",
    author: "Dr. Sarah Chen",
    date: "Nov 15, 2024",
    image: "/blog-ingredients-science.jpg",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "10 Tips for Glowing Skin This Season",
    excerpt:
      "From hydration hacks to seasonal adjustments, learn the essential tips for maintaining radiant skin year-round.",
    category: "Tips",
    author: "Amara Okafor",
    date: "Nov 12, 2024",
    image: "/blog-skincare-tips.jpg",
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Sustainable Skincare: Beauty with a Conscience",
    excerpt: "Explore how eco-conscious practices and sustainable ingredients are revolutionizing the beauty industry.",
    category: "Sustainability",
    author: "James Williams",
    date: "Nov 10, 2024",
    image: "/sustainability-eco-friendly.jpg",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "Understanding Your Skin Type: A Complete Guide",
    excerpt: "Learn to identify your unique skin type and select the perfect products tailored to your specific needs.",
    category: "Tips",
    author: "Dr. Maria Rossi",
    date: "Nov 8, 2024",
    image: "/blog-skincare-tips.jpg",
    readTime: "8 min",
  },
  {
    id: 5,
    title: "The Benefits of Regular Facial Treatments",
    excerpt:
      "Discover why professional facial treatments are a game-changer for maintaining optimal skin health and radiance.",
    category: "Trends",
    author: "Amara Okafor",
    date: "Nov 5, 2024",
    image: "/blog-trends-beauty.jpg",
    readTime: "5 min",
  },
  {
    id: 6,
    title: "Ingredient Spotlight: Hyaluronic Acid",
    excerpt: "Dive deep into one of skincare's most powerful hydrators and learn why dermatologists love it.",
    category: "Ingredients",
    author: "Dr. Sarah Chen",
    date: "Nov 1, 2024",
    image: "/blog-ingredients-science.jpg",
    readTime: "4 min",
  },
]

export default function BlogGrid() {
  const [filter, setFilter] = useState<string>("All")

  const categories = ["All", ...new Set(blogPosts.map((p) => p.category))]

  const filteredPosts = filter === "All" ? blogPosts : blogPosts.filter((p) => p.category === filter)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="subheading-luxury text-foreground mb-4">Skin Journal</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tips, trends, and skincare insights from our expert team
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full transition-all text-sm font-medium ${
                filter === category
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {filteredPosts.length > 0 && (
          <div className="mb-16">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg h-96 mb-6">
                <img
                  src={filteredPosts[0].image || "/placeholder.svg"}
                  alt={filteredPosts[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="max-w-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <span className="inline-block bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-medium">
                    {filteredPosts[0].category}
                  </span>
                  <span className="text-xs text-muted-foreground">{filteredPosts[0].readTime} read</span>
                </div>
                <h3 className="font-serif text-3xl font-light text-foreground mb-4 leading-tight">
                  {filteredPosts[0].title}
                </h3>
                <p className="text-muted-foreground mb-6">{filteredPosts[0].excerpt}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${filteredPosts[0].author}`}
                    alt={filteredPosts[0].author}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="text-sm">
                    <p className="font-medium text-foreground">{filteredPosts[0].author}</p>
                    <p className="text-muted-foreground">{filteredPosts[0].date}</p>
                  </div>
                  <a href="#" className="ml-auto text-secondary hover:text-secondary/80 transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <article
              key={post.id}
              className="group cursor-pointer bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all border border-border"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category and Read Time */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-lg font-medium text-foreground mb-3 line-clamp-2">{post.title}</h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>

                {/* Meta */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`}
                    alt={post.author}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="text-xs flex-1">
                    <p className="font-medium text-foreground">{post.author}</p>
                    <p className="text-muted-foreground">{post.date}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
