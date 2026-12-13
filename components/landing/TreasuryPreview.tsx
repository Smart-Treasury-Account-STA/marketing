import Image from 'next/image'

import { cn } from '@/lib/utils'

import RollingText from './RollingText'
import { CalendarIcon } from './icons'

// Product illustration: a treasury overview whose balances drop as each
// upcoming payment runs, then the list moves on to the next dates. Names and
// amounts are made up.

const balances = [
  {
    token: 'USDC',
    icon: { src: '/usdc.svg' },
    keyframes: 'c26k1',
    available: ['19,842.50', '14,917.50', '19,842.50'],
    committed: '8,405.00',
  },
  {
    token: 'XLM',
    // A black mark on a transparent ground: white on the dark theme.
    icon: { src: '/xlm.png', className: 'dark:invert' },
    keyframes: 'c26k2',
    available: ['81,260.00', '69,510.00', '81,260.00'],
    committed: '11,750.00',
  },
]

// Each row rolls its four cells together; rows start 0.15 s apart.
type Roll = { keyframes: string; items: string[] }

const payments: {
  delay: number
  date: Roll
  name: Roll
  kind: Roll
  amount: Roll
}[] = [
  {
    delay: 0.15,
    date: { keyframes: 'c26k3', items: ['Dec 5', 'Dec 10', 'Dec 12', 'Dec 5'] },
    name: {
      keyframes: 'c26k4',
      items: ['James Miller', 'Michael Brown', 'Sarah Johnson', 'James Miller'],
    },
    kind: {
      keyframes: 'c26k5',
      items: ['Recurring', 'Scheduled', 'Recurring'],
    },
    amount: {
      keyframes: 'c26k6',
      items: [
        '11,750.00 XLM',
        '4,925.00 USDC',
        '3,480.00 USDC',
        '11,750.00 XLM',
      ],
    },
  },
  {
    delay: 0.3,
    date: {
      keyframes: 'c26k7',
      items: ['Dec 10', 'Dec 12', 'Jan 5', 'Dec 10'],
    },
    name: {
      keyframes: 'c26k8',
      items: [
        'Michael Brown',
        'Sarah Johnson',
        'James Miller',
        'Michael Brown',
      ],
    },
    kind: {
      keyframes: 'c26k9',
      items: ['Recurring', 'Scheduled', 'Recurring'],
    },
    amount: {
      keyframes: 'c26k10',
      items: [
        '4,925.00 USDC',
        '3,480.00 USDC',
        '11,750.00 XLM',
        '4,925.00 USDC',
      ],
    },
  },
  {
    delay: 0.45,
    date: {
      keyframes: 'c26k11',
      items: ['Dec 12', 'Jan 5', 'Jan 10', 'Dec 12'],
    },
    name: {
      keyframes: 'c26k12',
      items: [
        'Sarah Johnson',
        'James Miller',
        'Michael Brown',
        'Sarah Johnson',
      ],
    },
    kind: {
      keyframes: 'c26k13',
      items: ['Scheduled', 'Recurring', 'Scheduled'],
    },
    amount: {
      keyframes: 'c26k14',
      items: [
        '3,480.00 USDC',
        '11,750.00 XLM',
        '4,925.00 USDC',
        '3,480.00 USDC',
      ],
    },
  },
]

const CYCLE = 12

export default function TreasuryPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of a treasury overview in STA, payments running on their dates"
      className="bg-sta-surface border-sta-line shadow-sta-preview box-border flex w-full flex-col gap-3.5 rounded-[18px] border p-5 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-baseline gap-2.5">
          <span className="text-sta-navy text-[17px] font-semibold">
            Treasury
          </span>
          <span className="text-sta-muted text-[13px] font-medium">
            Operations
          </span>
          <span className="bg-sta-green-soft text-sta-green inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12px] font-medium whitespace-nowrap">
            Active
          </span>
        </span>
        <span className="text-sta-ink inline-flex items-center gap-1.5 text-[12px]">
          <span className="bg-sta-green-dot size-[7px] rounded-full" />
          Stellar Mainnet
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {balances.map(({ token, icon, keyframes, available, committed }) => (
          <div
            key={token}
            className="border-sta-line bg-sta-card flex flex-[1_1_200px] flex-col gap-2.5 rounded-xl border p-4"
          >
            <span className="text-sta-navy flex items-center gap-2 text-[13px] font-semibold">
              <Image
                src={icon.src}
                alt=""
                width={24}
                height={24}
                unoptimized
                className={cn('size-6 object-contain', icon.className)}
              />
              {token}
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-sta-muted text-[11px]">Available</span>
              <span className="text-sta-navy text-[22px] font-semibold">
                <RollingText
                  items={available}
                  keyframes={keyframes}
                  duration={CYCLE}
                  delay={0.6}
                />
              </span>
            </span>
            <span className="text-sta-muted flex items-center gap-1.5 text-[12px]">
              Committed · next 30 days
              <span className="text-sta-ink inline-block leading-[1.2em] whitespace-nowrap tabular-nums">
                {committed}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="border-sta-line bg-sta-card rounded-xl border pt-3">
        <span className="flex items-center justify-between px-4 pb-2.5">
          <span className="text-sta-navy text-[13px] font-semibold">
            Upcoming payments
          </span>
          <span className="text-sta-muted inline-flex items-center gap-1.5 text-[12px]">
            <CalendarIcon size={14} />
            Today
            <span className="text-sta-navy font-semibold">
              <RollingText
                items={['Dec 1', 'Dec 6', 'Dec 11', 'Dec 1']}
                keyframes="c26k15"
                duration={CYCLE}
              />
            </span>
          </span>
        </span>
        {payments.map(({ delay, date, name, kind, amount }) => (
          <div
            key={date.keyframes}
            className="border-sta-line-soft flex items-center gap-3.5 border-t px-4 py-[11px]"
          >
            <span className="text-sta-navy w-[52px] flex-none text-[13px] font-medium">
              <RollingText {...date} duration={CYCLE} delay={delay} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-px">
              <span className="text-sta-navy text-[13px] font-medium">
                <RollingText {...name} duration={CYCLE} delay={delay} />
              </span>
              <span className="text-sta-muted text-[11px]">
                <RollingText {...kind} duration={CYCLE} delay={delay} />
              </span>
            </span>
            <span className="text-sta-navy text-[13px] font-semibold">
              <RollingText
                {...amount}
                duration={CYCLE}
                delay={delay}
                align="right"
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
