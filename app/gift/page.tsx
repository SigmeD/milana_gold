import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { GiftQuiz } from '@/components/gift/GiftQuiz'

export default function GiftRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <section className="text-center py-16 px-6">
          <h1 className="font-script text-[clamp(64px,10vw,144px)] text-gold leading-none">{ru.gift.title}</h1>
        </section>
        <GiftQuiz t={ru} locale="ru" />
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
