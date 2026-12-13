import FeatureSection from './FeatureSection'
import RollingText from './RollingText'

const CYCLE = 5

export default function GuardiansSection() {
  return (
    <FeatureSection
      id="guardians"
      label="Guardians"
      eyebrow="Guardians"
      title="A recovery plan from day one"
      description="Choose up to 3 guardians when you create the treasury. If a wallet is lost or compromised, they can step in."
      points={[
        'One guardian can freeze the treasury',
        'Guardians approve a new owner wallet',
        'Final after 24 hours, the creator can cancel',
      ]}
    >
      <div
        role="img"
        aria-label="One guardian freezes the treasury"
        className="flex w-full flex-col items-center gap-[22px] text-center"
      >
        <span className="block h-[124px] w-[120px] overflow-hidden">
          <span
            data-odo=""
            className="block"
            style={{ animation: `c26k24 ${CYCLE}s infinite` }}
          >
            <Shield />
            <Shield frozen />
            <Shield />
          </span>
        </span>
        <span className="text-[28px] font-semibold tracking-[-0.01em]">
          <RollingText
            items={[
              { text: 'Treasury active', className: 'text-sta-blue' },
              { text: 'Treasury frozen', className: 'text-sta-navy' },
              { text: 'Treasury active', className: 'text-sta-blue' },
            ]}
            keyframes="c26k22"
            duration={CYCLE}
            align="center"
          />
        </span>
        <span className="text-sta-muted text-[15px]">
          <RollingText
            items={[
              {
                text: 'Any guardian can freeze it',
                className: 'text-sta-muted',
              },
              { text: 'Frozen by Emily Davis', className: 'text-sta-ink' },
              {
                text: 'Any guardian can freeze it',
                className: 'text-sta-muted',
              },
            ]}
            keyframes="c26k23"
            duration={CYCLE}
            align="center"
          />
        </span>
        <span
          aria-hidden="true"
          className="bg-sta-line-soft relative flex rounded-[22px] p-1"
        >
          <span
            data-odo=""
            className="bg-sta-fill absolute top-1 left-1 h-9 w-24 rounded-[18px]"
            style={{ animation: `c26k25 ${CYCLE}s infinite` }}
          />
          <span
            data-odo=""
            className="relative w-24 text-center text-[14px] leading-9 font-semibold text-white"
            style={{ animation: `c26k26 ${CYCLE}s infinite` }}
          >
            Active
          </span>
          <span
            data-odo=""
            className="text-sta-muted relative w-24 text-center text-[14px] leading-9 font-semibold"
            style={{ animation: `c26k27 ${CYCLE}s infinite` }}
          >
            Frozen
          </span>
        </span>
      </div>
    </FeatureSection>
  )
}

function Shield({ frozen = false }: { frozen?: boolean }) {
  return (
    <svg
      width="120"
      height="124"
      viewBox="-60 -60 120 124"
      aria-hidden="true"
      className="block"
    >
      <path
        d="M0 -52 -42 -36v30c0 28 18 48 42 56 24-8 42-28 42-56v-30z"
        className={
          frozen
            ? 'fill-sta-fill stroke-sta-fill'
            : 'fill-sta-card stroke-sta-ring'
        }
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        transform="translate(0 -4.1) scale(2.2)"
        d="M-6 -1h12v9h-12zM-3.5 -1v-3a3.5 3.5 0 0 1 7 0v3"
        fill="none"
        className={frozen ? 'stroke-white' : 'stroke-sta-ring'}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
