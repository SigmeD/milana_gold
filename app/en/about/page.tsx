import Image from 'next/image'
import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { HairlineDivider } from '@/components/ui/HairlineDivider'

export default function AboutEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main>
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <Image src="/photos/about/workshop.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/30 to-bg" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="font-script text-[clamp(64px,10vw,144px)] text-gold leading-none">{en.about.title}</h1>
          </div>
        </section>
        <section className="max-w-2xl mx-auto px-6 py-24 text-center">
          <p className="text-ink leading-relaxed text-[18px]">{en.about.lead}</p>
        </section>
        <HairlineDivider withDiamond className="max-w-2xl mx-auto" />
        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5]"><Image src="/photos/about/master.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>
          <div>
            <p className="font-script text-[clamp(40px,5vw,80px)] text-gold leading-tight">«Every piece tells a story that outlives us»</p>
            <p className="mt-6 text-[12px] tracking-caps uppercase text-ink-dim">— Mehmet Usta, master craftsman, 30 years</p>
          </div>
        </section>
        <section className="bg-bg-warm py-24 text-center">
          <h2 className="font-light text-[clamp(28px,4vw,48px)] tracking-display">{en.about.visitUs}</h2>
          <p className="mt-6 text-ink-dim">{en.about.address}</p>
          <div className="mt-12 max-w-3xl mx-auto px-6">
            <div className="relative aspect-[16/9]"><Image src="/photos/about/bazaar.jpg" alt="Grand Bazaar" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" /></div>
          </div>
        </section>
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
