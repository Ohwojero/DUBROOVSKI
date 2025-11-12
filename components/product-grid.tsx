"use client"

import { useState } from "react"
import { Search, X, Plus, Check } from "lucide-react"
import { useShop } from "./shop-context"

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  rating: number
  reviews: number
  badge?: string
}

const products: Product[] = [
  {
    id: 1,
    name: "Radiant Serum",
    description: "Luminosity & glow serum",
    price: 129,
    image: "/serum-bottle-golden.jpg",
    category: "Serums",
    rating: 4.9,
    reviews: 245,
    badge: "Dermatologist Approved",
  },
  {
    id: 2,
    name: "Hydration Luxe",
    description: "Deep moisture therapy",
    price: 89,
    image: "/luxury-moisturizer-bottle.jpg",
    category: "Moisturizers",
    rating: 4.8,
    reviews: 189,
  },
  {
    id: 3,
    name: "Pure Cleanser",
    description: "Gentle purification",
    price: 65,
    image: "/cleanser-bottle-minimalist.jpg",
    category: "Cleansers",
    rating: 4.9,
    reviews: 312,
    badge: "Bestseller",
  },
  {
    id: 4,
    name: "Night Elixir",
    description: "Overnight rejuvenation",
    price: 145,
    image: "/night-cream-luxury-bottle.jpg",
    category: "Night Care",
    rating: 5.0,
    reviews: 156,
    badge: "Dermatologist Approved",
  },
  {
    id: 5,
    name: "Eye Contour",
    description: "Delicate eye care",
    price: 99,
    image: "/luxury-skincare-product-close-up.jpg",
    category: "Eye Care",
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 6,
    name: "Facial Mask",
    description: "Weekly treatment mask",
    price: 75,
    image: "/luxury-skincare-product-elegant-minimalist.jpg",
    category: "Masks",
    rating: 4.8,
    reviews: 203,
  },
  {
    id: 7,
    name: "SPF Protection",
    description: "UV defense cream",
    price: 85,
    image: "/serum-bottle-golden.jpg",
    category: "SPF",
    rating: 4.9,
    reviews: 178,
  },
  {
    id: 8,
    name: "Body Oil",
    description: "Luxe body treatment",
    price: 95,
    image: "/luxury-moisturizer-bottle.jpg",
    category: "Body Care",
    rating: 4.8,
    reviews: 145,
  },
]

export default function ProductGrid() {
  const { addToCart, cart } = useShop()
  const [filter, setFilter] = useState<string>("All")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [addedToCart, setAddedToCart] = useState<number | null>(null)

  const categories = ["All", ...new Set(products.map((p) => p.category))]

  const filteredProducts = filter === "All" ? products : products.filter((p) => p.category === filter)

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setAddedToCart(product.id)
    setTimeout(() => setAddedToCart(null), 2000)
  }

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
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

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border"
          >
            {/* Product Image */}
            <div className="relative h-64 overflow-hidden bg-muted">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {product.badge && (
                <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-xs px-3 py-1 rounded-full font-medium">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-5">
              <h3 className="font-serif text-lg font-medium text-foreground mb-1">{product.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{product.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${i < Math.round(product.rating) ? "text-secondary" : "text-muted"}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>

              {/* Price and Action */}
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold text-secondary">${product.price}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                    aria-label="Quick view"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`p-2 rounded-full transition-all ${
                      addedToCart === product.id ? "bg-secondary text-secondary-foreground" : "hover:bg-secondary/20"
                    }`}
                  >
                    {addedToCart === product.id ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col md:flex-row gap-8 p-8">
              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={selectedProduct.image || "/placeholder.svg"}
                  alt={selectedProduct.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              {/* Details */}
              <div className="md:w-1/2">
                <h2 className="text-2xl font-serif font-medium text-foreground mb-2">{selectedProduct.name}</h2>
                <p className="text-secondary text-2xl font-semibold mb-4">${selectedProduct.price}</p>
                <p className="text-foreground mb-6">{selectedProduct.description}</p>

                {selectedProduct.badge && (
                  <div className="inline-block bg-secondary/20 text-secondary px-3 py-1 rounded-full text-sm mb-6 font-medium">
                    {selectedProduct.badge}
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct)
                      setSelectedProduct(null)
                    }}
                    className="px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90 flex-1"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg border-2 border-secondary text-secondary bg-transparent hover:bg-secondary hover:text-secondary-foreground flex-1"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
