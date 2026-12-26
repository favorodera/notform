import { tv, type VariantProps } from 'tailwind-variants'

/** Every button, and every link that looks like one. */
export const button = tv({
  base: `
    inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm
    font-medium whitespace-nowrap transition-colors select-none

    disabled:opacity-50

    data-pending:opacity-60

    [&_svg]:block-4 [&_svg]:inline-4
  `,
  defaultVariants: { intent: 'quiet', size: 'sm' },
  variants: {
    intent: {
      ghost: `
        text-muted-foreground

        hover:bg-foreground/6 hover:text-foreground
      `,
      quiet: `
        bg-foreground/6 text-foreground

        hover:bg-foreground/12
      `,
      solid: `
        bg-primary text-primary-foreground

        hover:bg-primary/85
      `,
    },
    size: {
      icon: 'block-8 inline-8',
      md: 'px-4 block-10',
      sm: 'px-3 block-8',
    },
  },
})

export type ButtonVariants = VariantProps<typeof button>
