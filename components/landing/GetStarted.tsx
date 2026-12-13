import { APP_URL } from '@/lib/links'

import ButtonLink from './ButtonLink'
import { ArrowRightIcon } from './icons'

export default function GetStarted() {
  return (
    <section aria-label="Get started">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[22px] px-5 pt-20 pb-[72px] text-center sm:px-10 lg:pt-[104px] lg:pb-[88px]">
        <h2 className="m-0 text-[34px] leading-[1.15] font-semibold tracking-[-0.015em] text-balance text-white sm:text-[44px]">
          Set up your treasury today
        </h2>
        <p className="text-sta-hero-muted m-0 text-[17px] leading-[1.6]">
          Connect your wallet, add your guardians and set your limits.
        </p>
        <ButtonLink href={APP_URL} variant="inverse" size="lg">
          Create a treasury
          <ArrowRightIcon size={18} />
        </ButtonLink>
      </div>
    </section>
  )
}
