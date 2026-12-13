import type { ComponentProps } from 'react'

import { type VariantProps, cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// A plain <a> styled as a button. The app and the docs are other deployments
// behind this origin's proxy, so these links must not go through next/link.
const buttonLinkVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] font-semibold whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-sta-primary hover:bg-sta-primary-hover text-white',
        secondary:
          'border-sta-border text-sta-navy hover:bg-sta-surface bg-sta-card border',
        // On the navy band, which stays navy in both themes: so does this.
        inverse: 'text-sta-hero hover:bg-sta-hero-tint bg-white',
      },
      size: {
        sm: 'h-[42px] px-[18px] text-[15px]',
        md: 'h-12 px-[22px] text-[15px]',
        lg: 'h-[50px] px-6 text-[15px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

type ButtonLinkProps = ComponentProps<'a'> &
  VariantProps<typeof buttonLinkVariants>

export default function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(buttonLinkVariants({ variant, size }), className)}
      {...props}
    />
  )
}
