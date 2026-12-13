import { SectionEyebrow } from './FeatureSection'
import {
  FreezeIcon,
  HistoryIcon,
  ListIcon,
  PauseIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from './icons'

const protections = [
  {
    Icon: ListIcon,
    title: 'Approved beneficiaries',
    description:
      'Payments to an address that is not on your list are refused by the contract.',
  },
  {
    Icon: SlidersIcon,
    title: 'Limit per payment',
    description:
      'Each token has a maximum per payment, also applied to each recipient of a split.',
  },
  {
    Icon: PauseIcon,
    title: 'Pause',
    description:
      'Stops every payment, scheduled ones too. Deposits still arrive.',
  },
  {
    Icon: FreezeIcon,
    title: 'Freeze',
    description:
      'Like Pause, but only a recovery can lift it. The owner or one guardian can trigger it.',
  },
  {
    Icon: ShieldCheckIcon,
    title: 'Recovery',
    description:
      'Guardians approve a new owner. At least 24 hours, the creator can cancel.',
  },
  {
    Icon: HistoryIcon,
    title: 'Full history',
    description:
      'Every payment and change is on-chain and listed in your activity.',
  },
]

export default function SecuritySection() {
  return (
    <section id="security" aria-label="Security" className="bg-sta-surface">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-5 py-20 sm:px-10 lg:py-24">
        <div className="flex max-w-[720px] flex-col gap-3.5">
          <SectionEyebrow>Security</SectionEyebrow>
          <h2 className="text-sta-navy m-0 text-[30px] leading-[1.2] font-semibold tracking-[-0.01em] text-balance sm:text-[36px]">
            Protection written into the contracts
          </h2>
          <p className="text-sta-ink m-0 text-[17px] leading-[1.6]">
            The rules are checked on-chain at the moment of each payment,
            scheduled ones included.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-10 gap-y-8">
          {protections.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="box-border flex flex-[1_1_300px] gap-3.5 py-1"
            >
              <span className="bg-sta-blue-soft text-sta-blue-strong flex size-10 flex-none items-center justify-center rounded-[10px]">
                <Icon size={20} />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-sta-navy m-0 text-[17px] font-semibold">
                  {title}
                </h3>
                <p className="text-sta-ink m-0 text-[15px] leading-[1.6]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
