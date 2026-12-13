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
        primary: 'bg-sta-blue hover:bg-sta-blue-strong text-white',
        secondary:
          'border-sta-border text-sta-navy hover:bg-sta-surface border bg-white',
        inverse: 'text-sta-navy hover:bg-sta-blue-soft bg-white',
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
