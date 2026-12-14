import { AnnouncementBar } from '../components/sections/AnnouncementBar'
import { HeroSection } from '../components/sections/HeroSection'
import { FeaturesStrip } from '../components/sections/FeaturesStrip'
import { AboutSection } from '../components/sections/AboutSection'
import { MenuPreview } from '../components/sections/MenuPreview'
import { GallerySection } from '../components/sections/GallerySection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { VisitSection } from '../components/sections/VisitSection'
import { NewsletterSection } from '../components/sections/NewsletterSection'

export default function HomePage() {
  return (
    <div>
      <AnnouncementBar />
      <HeroSection />
      <FeaturesStrip />
      <AboutSection />
      <MenuPreview />
      <GallerySection />
      <TestimonialsSection />
      <VisitSection />
      <NewsletterSection />
    </div>
  )
}
