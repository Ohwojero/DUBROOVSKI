import Header from "@/components/header"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"

export default function ContactPage() {
  return (
    <main className="bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="heading-luxury text-foreground mb-4">Let&apos;s Connect</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We&apos;re here to help. Reach out with any questions about our skincare products and services.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ContactForm />
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <h2 className="subheading-luxury text-foreground text-center mb-12">Find Us</h2>
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border border-border bg-background">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.3289122410323!2d-74.00601892346936!3d40.71271970000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a325873d7c9%3A0x71f2e8b86db6c9e!2s123%20Luxury%20Lane%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
