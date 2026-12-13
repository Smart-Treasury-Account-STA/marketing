import { APP_URL, DOCS_URL } from '@/lib/links'

import ButtonLink from './ButtonLink'
import StaLogo from './StaLogo'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Rules', href: '#rules' },
  { label: 'Payments', href: '#schedule' },
  { label: 'Guardians', href: '#guardians' },
  { label: 'Security', href: '#security' },
  { label: 'Docs', href: DOCS_URL },
]

export default function SiteHeader() {
  return (
    <header className="border-sta-line bg-sta-card/96 sticky top-0 z-10 border-b">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:gap-6 sm:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <StaLogo width={34} height={32} />
          <span className="text-sta-navy text-[20px] font-bold">STA</span>
        </a>
        {/* Six links do not fit next to the logo and the button on narrow
            screens; the sections are one scroll away and Docs is linked again
            in the hero and the footer. */}
        <nav
          aria-label="Main"
          className="text-sta-ink hidden flex-wrap items-center gap-7 text-[15px] lg:flex"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="hover:text-sta-navy transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
        {/* The switcher stays when the nav links are hidden. */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <ButtonLink href={APP_URL} size="sm">
            Open the app
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
