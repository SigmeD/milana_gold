import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { GiftQuiz } from '@/components/gift/GiftQuiz'

export default function GiftEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main>
        <section className="text-center py-16 px-6">
          <h1 className="font-script text-[clamp(64px,10vw,144px)] text-gold leading-none">{en.gift.title}</h1>
        </section>
        <GiftQuiz t={en} locale="en" />
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
