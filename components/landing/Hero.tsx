import Image from 'next/image'

import { APP_URL, DOCS_URL } from '@/lib/links'

import ButtonLink from './ButtonLink'
import TreasuryPreview from './TreasuryPreview'
import { ArrowRightIcon, LockIcon } from './icons'

export default function Hero() {
  return (
    <section
      id="product"
      aria-label="Introduction"
      className="to-sta-surface from-sta-card bg-linear-to-b"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-14 px-5 pt-16 pb-20 sm:px-10 lg:pt-[88px] lg:pb-24">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          {/* The corrected design's values, as is (Landing.dc.html): the
              wordmark sits on the text's baseline, then both are nudged so
              the optical centres line up. */}
          <span className="bg-sta-blue-soft text-sta-blue-strong inline-flex items-baseline self-start rounded-full px-3 py-1.5 text-[13px] font-medium">
            <span className="relative -top-px">Built on</span>
            {/* CSS picks the wordmark, so nothing waits for the theme. */}
            <Image
              src="/stellar-wordmark-black.png"
              alt="Stellar"
              width={191}
              height={48}
              unoptimized
              className="relative top-[2.43px] ml-[4.22px] block h-[14.6px] w-auto dark:hidden"
            />
            <Image
              src="/stellar-wordmark-white.png"
              alt="Stellar"
              width={480}
              height={120}
              unoptimized
              className="relative top-[2.43px] ml-[4.22px] hidden h-[14.6px] w-auto dark:block"
            />
          </span>
          <h1 className="text-sta-navy m-0 text-[42px] leading-[1.08] font-bold tracking-[-0.02em] sm:text-[56px]">
            Programmable treasury on Stellar
          </h1>
          <p className="text-sta-ink m-0 text-[17px] leading-[1.6] sm:text-[19px]">
            Automate payments, approvals and treasury workflows under predefined
            on-chain rules.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={APP_URL}>
              Open the app
              <ArrowRightIcon size={18} />
            </ButtonLink>
            <ButtonLink href={DOCS_URL} variant="secondary">
              Read the docs
            </ButtonLink>
          </div>
          <span className="text-sta-muted flex items-center gap-2 text-[14px]">
            <LockIcon size={16} />
            Your keys never leave your wallet.
          </span>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <TreasuryPreview />
        </div>
      </div>
    </section>
  )
}
