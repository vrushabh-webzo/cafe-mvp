import { HeroSection } from '../components/sections/HeroSection'
import { FeaturesStrip } from '../components/sections/FeaturesStrip'
import { MenuPreview } from '../components/sections/MenuPreview'
import { AboutSection } from '../components/sections/AboutSection'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { NewsletterSection } from '../components/sections/NewsletterSection'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturesStrip />
      <MenuPreview />
      <AboutSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  )
}
