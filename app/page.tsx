import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { CategoriesStrip } from '@/components/sections/CategoriesStrip'
import { SarayTeaser } from '@/components/sections/SarayTeaser'
import { ARPromoBlock } from '@/components/sections/ARPromoBlock'
import { EditorialStory } from '@/components/sections/EditorialStory'

export default function HomeRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <HeroSection t={ru} locale="ru" />
        <CategoriesStrip t={ru} locale="ru" />
        <SarayTeaser t={ru} locale="ru" />
        <ARPromoBlock t={ru} />
        <EditorialStory t={ru} />
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
