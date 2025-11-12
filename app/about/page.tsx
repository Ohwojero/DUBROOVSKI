import Header from "@/components/header"
import Footer from "@/components/footer"
import HeroCarousel from "@/components/hero-carousel"
import StorySection from "@/components/story-section"
import PhilosophyCards from "@/components/philosophy-cards"
import TeamGallery from "@/components/team-gallery"

export default function AboutPage() {
  return (
    <main className="bg-background">
      <Header />
      <HeroCarousel />
      <StorySection />
      <PhilosophyCards />
      <TeamGallery />
      <Footer />
    </main>
  )
}
