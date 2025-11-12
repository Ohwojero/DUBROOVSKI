"use client"

import { useState } from "react"
import AdminSidebar from "./admin-sidebar"
import { TrendingUp, Plus, Trash2, Edit2 } from "lucide-react"

const mockData = {
  users: [
    { id: 1, name: "Sarah Johnson", email: "sarah@example.com", joinDate: "2024-01-15", status: "Active" },
    { id: 2, name: "Emily Chen", email: "emily@example.com", joinDate: "2024-02-20", status: "Active" },
    { id: 3, name: "Maria Rossi", email: "maria@example.com", joinDate: "2024-03-10", status: "Inactive" },
  ],
  products: [
    { id: 1, name: "Radiant Serum", price: 129, stock: 45, category: "Serums" },
    { id: 2, name: "Hydration Luxe", price: 89, stock: 62, category: "Moisturizers" },
    { id: 3, name: "Pure Cleanser", price: 65, stock: 120, category: "Cleansers" },
  ],
  orders: [
    { id: "ORD-001", customer: "Sarah Johnson", amount: "$287.50", status: "Shipped", date: "2024-11-15" },
    { id: "ORD-002", customer: "Emily Chen", amount: "$156.80", status: "Processing", date: "2024-11-14" },
    { id: "ORD-003", customer: "Maria Rossi", amount: "$410.20", status: "Delivered", date: "2024-11-13" },
  ],
  analytics: {
    totalSales: "$45,280",
    activeUsers: "2,847",
    orderCount: "1,234",
    conversionRate: "3.8%",
  },
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("analytics")

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="heading-luxury text-foreground">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
            <p className="text-muted-foreground">Manage {activeTab} and track performance</p>
          </div>

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="grid md:grid-cols-4 gap-6">
              {Object.entries(mockData.analytics).map(([key, value]) => (
                <div
                  key={key}
                  className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-shadow"
                >
                  <p className="text-sm text-muted-foreground mb-2 capitalize">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </p>
                  <p className="text-2xl font-semibold text-secondary">{value}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    +12.5% from last month
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-serif text-lg font-medium">User Management</h2>
                <button className="px-4 py-2 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90 text-sm">
                  Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Join Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.users.map((user) => (
                      <tr key={user.id} className="border-t border-border hover:bg-muted/50">
                        <td className="px-6 py-4 text-sm text-foreground">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                        <td className="px-6 py-4 text-sm text-foreground">{user.joinDate}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-medium ${
                              user.status === "Active"
                                ? "bg-green-500/20 text-green-700"
                                : "bg-gray-500/20 text-gray-700"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button className="p-2 hover:bg-muted rounded transition-colors">
                            <Edit2 className="w-4 h-4 text-secondary" />
                          </button>
                          <button className="p-2 hover:bg-muted rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === "products" && (
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="font-serif text-lg font-medium">Product Management</h2>
                <button className="px-4 py-2 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90 text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.products.map((product) => (
                      <tr key={product.id} className="border-t border-border hover:bg-muted/50">
                        <td className="px-6 py-4 text-sm text-foreground font-medium">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{product.category}</td>
                        <td className="px-6 py-4 text-sm text-secondary font-semibold">${product.price}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-medium ${
                              product.stock > 50 ? "bg-green-500/20 text-green-700" : "bg-yellow-500/20 text-yellow-700"
                            }`}
                          >
                            {product.stock} in stock
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button className="p-2 hover:bg-muted rounded transition-colors">
                            <Edit2 className="w-4 h-4 text-secondary" />
                          </button>
                          <button className="p-2 hover:bg-muted rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <h2 className="font-serif text-lg font-medium">Order Overview</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Order ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockData.orders.map((order) => (
                      <tr key={order.id} className="border-t border-border hover:bg-muted/50">
                        <td className="px-6 py-4 text-sm font-medium text-foreground">{order.id}</td>
                        <td className="px-6 py-4 text-sm text-foreground">{order.customer}</td>
                        <td className="px-6 py-4 text-sm text-secondary font-semibold">{order.amount}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-medium ${
                              order.status === "Delivered"
                                ? "bg-green-500/20 text-green-700"
                                : order.status === "Shipped"
                                  ? "bg-blue-500/20 text-blue-700"
                                  : "bg-yellow-500/20 text-yellow-700"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Blog Tab */}
          {activeTab === "blog" && (
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-lg font-medium">Blog Management</h2>
                <button className="px-4 py-2 rounded-full font-medium transition-all duration-300 hover:shadow-lg bg-primary text-primary-foreground hover:bg-opacity-90 text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  New Article
                </button>
              </div>
              <p className="text-muted-foreground">Create and publish skincare articles easily. Editor coming soon.</p>
            </div>
          )}

          {/* Testimonials Tab */}
          {activeTab === "testimonials" && (
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="font-serif text-lg font-medium mb-6">Testimonials Manager</h2>
              <p className="text-muted-foreground">
                Approve, edit, or remove client reviews. Manager interface coming soon.
              </p>
            </div>
          )}

          {/* Newsletter Tab */}
          {activeTab === "newsletter" && (
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="font-serif text-lg font-medium mb-6">Newsletter Management</h2>
              <p className="text-muted-foreground">
                Track subscribers and manage your mailing list. Details coming soon.
              </p>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="font-serif text-lg font-medium mb-6">Site Settings</h2>
              <p className="text-muted-foreground">
                Manage themes, currencies, and platform preferences. Settings panel coming soon.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
