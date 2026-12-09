import { AboutSection } from '../components/home/AboutSection'
import { FeaturedProperties } from '../components/home/FeaturedProperties'
import { HeroSearch } from '../components/home/HeroSearch'

export default function HomePage() {
  return (
    <>
      <HeroSearch />
      <AboutSection />
      <FeaturedProperties />
    </>
  )
}
