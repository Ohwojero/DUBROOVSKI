import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturedCollections from "@/components/featured-collections"
import Footer from "@/components/footer"
import TreatmentsSection from "@/components/treatments-section"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import NewsletterSection from "@/components/newsletter-section"

export default function Home() {
  return (
    <main className="bg-background">
      <Header />
      <HeroSection />
      <FeaturedCollections />
      <TreatmentsSection />
      <TestimonialsCarousel />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
