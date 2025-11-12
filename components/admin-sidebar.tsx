"use client"

import { useState } from "react"
import { Users, ShoppingBag, Package, FileText, MessageSquare, Mail, BarChart3, Settings, Menu, X } from "lucide-react"

const menuItems = [
  { id: "users", label: "Users", icon: Users, href: "#users" },
  { id: "products", label: "Products", icon: ShoppingBag, href: "#products" },
  { id: "orders", label: "Orders", icon: Package, href: "#orders" },
  { id: "blog", label: "Blog", icon: FileText, href: "#blog" },
  { id: "testimonials", label: "Testimonials", icon: MessageSquare, href: "#testimonials" },
  { id: "newsletter", label: "Newsletter", icon: Mail, href: "#newsletter" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "#analytics" },
  { id: "settings", label: "Settings", icon: Settings, href: "#settings" },
]

export default function AdminSidebar({
  activeTab,
  onTabChange,
}: { activeTab: string; onTabChange: (tab: string) => void }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-card rounded-lg border border-border"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen w-64 bg-card border-r border-border p-6 transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <h1 className="text-xl font-serif font-light text-foreground mb-8 mt-12 md:mt-0">
          DUBROOVSKI
          <br />
          <span className="text-xs text-muted-foreground font-sans">Control Suite</span>
        </h1>

        {/* Menu */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id ? "bg-secondary text-secondary-foreground" : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-20" onClick={() => setIsOpen(false)} />}
    </>
  )
}
