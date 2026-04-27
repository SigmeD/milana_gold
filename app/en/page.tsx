import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesStrip } from '@/components/sections/CategoriesStrip'
import { SarayTeaser } from '@/components/sections/SarayTeaser'
import { ARPromoBlock } from '@/components/sections/ARPromoBlock'
import { EditorialStory } from '@/components/sections/EditorialStory'

export default function HomeEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main>
        <HeroSection t={en} locale="en" />
        <CategoriesStrip t={en} locale="en" />
        <SarayTeaser t={en} locale="en" />
        <ARPromoBlock t={en} />
        <EditorialStory t={en} />
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
