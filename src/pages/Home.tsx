import { Layout } from '@/components/Layout'
import { AboutSection } from '@/components/AboutSection'
import { NewsSection } from '@/components/NewsSection'
import { PublicationsSection } from '@/components/PublicationsSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { ServiceSection } from '@/components/ServiceSection'
import { publications } from '@/data/publications'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection, type SectionState } from '@/lib/scroll'

export function Home() {
  const location = useLocation()
  const section = (location.state as SectionState | null)?.section

  // Arriving from another page via a section link scrolls once the sections exist.
  useEffect(() => {
    if (section) scrollToSection(section)
  }, [location.key, section])

  return (
    <Layout>
      <AboutSection />
      <NewsSection />
      <PublicationsSection
        publications={publications}
        id="publications"
        title="Selected Publications & Manuscripts"
      />
      <ExperienceSection />
      <ServiceSection />
    </Layout>
  )
}
