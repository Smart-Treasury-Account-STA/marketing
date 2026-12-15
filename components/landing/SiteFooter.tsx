import Image from 'next/image'

import { APP_URL, DOCS_URL, GITHUB_URL } from '@/lib/links'

import StaLogo from './StaLogo'

const footerLinks = [
  { label: 'App', href: APP_URL },
  { label: 'Docs', href: DOCS_URL },
  { label: 'GitHub', href: GITHUB_URL },
]

export default function SiteFooter() {
  return (
    <footer className="mx-auto box-border flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-5 border-t border-white/12 px-5 pt-7 pb-9 sm:px-10">
      <span className="flex items-center gap-2.5">
        <StaLogo width={26} height={24} />
        <span className="text-[15px] font-bold text-white">STA</span>
        <span className="text-sta-dim text-[14px]">Smart Treasury Account</span>
      </span>
      <nav
        aria-label="Footer"
        className="text-sta-hero-muted flex flex-wrap gap-6 text-[14px]"
      >
        {footerLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="transition-colors hover:text-white"
          >
            {label}
          </a>
        ))}
      </nav>
      {/* The corrected design's values, as is (Landing.dc.html footer). */}
      <span className="text-sta-dim inline-flex items-baseline text-[14px]">
        <span className="relative -top-px">Built on</span>
        <Image
          src="/stellar-wordmark-white.png"
          alt="Stellar"
          width={480}
          height={120}
          unoptimized
          className="relative top-[2.62px] ml-[4.6px] block h-[15.72px] w-auto"
        />
      </span>
    </footer>
  )
}
