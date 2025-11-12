"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface ShopContextType {
  cart: CartItem[]
  currency: "USD" | "EUR" | "GBP"
  addToCart: (item: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  setCurrency: (currency: "USD" | "EUR" | "GBP") => void
  getTotalPrice: () => number
}

const ShopContext = createContext<ShopContextType | undefined>(undefined)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP">("USD")

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id)
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p))
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((p) => p.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    setCart((prev) =>
      quantity > 0 ? prev.map((p) => (p.id === id ? { ...p, quantity } : p)) : prev.filter((p) => p.id !== id),
    )
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <ShopContext.Provider
      value={{
        cart,
        currency,
        addToCart,
        removeFromCart,
        updateQuantity,
        setCurrency,
        getTotalPrice,
      }}
    >
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) {
    throw new Error("useShop must be used within ShopProvider")
  }
  return context
}
