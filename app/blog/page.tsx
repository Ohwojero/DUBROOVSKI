import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogGrid from "@/components/blog-grid"

export default function BlogPage() {
  return (
    <main className="bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="heading-luxury text-foreground mb-4">Skin Journal</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Expert insights, skincare tips, and beauty trends to elevate your routine
          </p>
        </div>
      </section>

      <BlogGrid />
      <Footer />
    </main>
  )
}
