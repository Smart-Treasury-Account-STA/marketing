import GetStarted from '@/components/landing/GetStarted'
import GuardiansSection from '@/components/landing/GuardiansSection'
import Hero from '@/components/landing/Hero'
import PaymentsSection from '@/components/landing/PaymentsSection'
import RulesSection from '@/components/landing/RulesSection'
import SecuritySection from '@/components/landing/SecuritySection'
import SiteFooter from '@/components/landing/SiteFooter'
import SiteHeader from '@/components/landing/SiteHeader'

export default function Home() {
  return (
    // `leading-[normal]`: the design is set with the browser's default line
    // height, not Tailwind's 1.5. No overflow clipping on this tree: it would
    // break the sticky header.
    <div
      id="top"
      className="bg-sta-navy text-sta-navy font-sans leading-[normal]"
    >
      <SiteHeader />
      <main>
        <Hero />
        <RulesSection />
        <PaymentsSection />
        <GuardiansSection />
        <SecuritySection />
      </main>
      {/* One background for the call to action and the footer: the glow is
          anchored to the bottom of the pair. */}
      <div className="bg-[radial-gradient(900px_400px_at_50%_100%,var(--color-sta-deep)_0%,var(--color-sta-navy)_70%)]">
        <GetStarted />
        <SiteFooter />
      </div>
    </div>
  )
}
