"use client"

import { useState } from "react"
import { ShoppingBag, X, Trash2, ChevronDown } from "lucide-react"
import { useShop } from "./shop-context"

const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
}

const currencyRates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
}

export default function CartDrawer() {
  const { cart, currency, setCurrency, removeFromCart, updateQuantity, getTotalPrice } = useShop()
  const [isOpen, setIsOpen] = useState(false)
  const [showCurrencyMenu, setShowCurrencyMenu] = useState(false)

  const totalPrice = getTotalPrice() * (currencyRates[currency] || 1)
  const symbol = currencySymbols[currency]

  return (
    <>
      {/* Cart Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 bg-secondary text-secondary-foreground rounded-full p-4 shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Open cart"
      >
        <ShoppingBag className="w-6 h-6" />
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
            {cart.length}
          </span>
        )}
      </button>

      {/* Drawer Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}

      {/* Cart Drawer */}
      <div
        className={`fixed right-0 top-0 h-screen w-full max-w-md bg-card border-l border-border shadow-2xl z-50 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-serif font-medium text-foreground">Your Cart</h2>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Currency Switcher */}
        <div className="p-4 border-b border-border relative">
          <button
            onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
            className="w-full flex items-center justify-between px-4 py-2 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
          >
            <span className="text-sm font-medium">
              {currencySymbols[currency]} {currency}
            </span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {showCurrencyMenu && (
            <div className="absolute top-16 left-4 right-4 bg-background border border-border rounded-lg shadow-lg z-10">
              {Object.keys(currencySymbols).map((curr) => (
                <button
                  key={curr}
                  onClick={() => {
                    setCurrency(curr as "USD" | "EUR" | "GBP")
                    setShowCurrencyMenu(false)
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  {currencySymbols[curr]} {curr}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-border">
                {/* Item Image */}
                <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Item Details */}
                <div className="flex-1">
                  <h3 className="font-medium text-foreground text-sm mb-1">{item.name}</h3>
                  <p className="text-secondary font-semibold text-sm mb-2">
                    {symbol}
                    {(item.price * currencyRates[currency]).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 py-1 bg-muted rounded hover:bg-muted/80 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 py-1 bg-muted rounded hover:bg-muted/80 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto p-1 text-destructive hover:bg-destructive/10 rounded transition-colors"
                      aria-label="Remove from cart"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-border p-6 space-y-4">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">Total:</span>
              <span className="text-2xl font-semibold text-secondary">
                {symbol}
                {totalPrice.toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button className="w-full px-8 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
