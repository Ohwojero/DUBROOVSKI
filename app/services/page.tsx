import Header from "@/components/header"
import Footer from "@/components/footer"
import ServicesCarousel from "@/components/services-carousel"
import ServiceDetails from "@/components/service-details"
import BookingSection from "@/components/booking-section"

export default function ServicesPage() {
  return (
    <main className="bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="heading-luxury text-foreground mb-4">Premium Skincare Services</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience transformative treatments designed to reveal your most radiant skin
          </p>
        </div>
      </section>

      <ServicesCarousel />
      <ServiceDetails />
      <BookingSection />
      <Footer />
    </main>
  )
}
