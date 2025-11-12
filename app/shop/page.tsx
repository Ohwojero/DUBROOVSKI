import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductGrid from "@/components/product-grid"
import CartDrawer from "@/components/cart-drawer"
import { ShopProvider } from "@/components/shop-context"

export default function ShopPage() {
  return (
    <ShopProvider>
      <main className="bg-background">
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="heading-luxury text-foreground mb-4">Shop Our Collections</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our premium skincare products, each formulated with the finest ingredients for your best skin.
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ProductGrid />
          </div>
        </section>

        <Footer />
        <CartDrawer />
      </main>
    </ShopProvider>
  )
}
