import { tv } from 'tailwind-variants'

export const tabs = tv({
  slots: {
    list: 'flex gap-1 overflow-x-auto border-be p-2',
    panel: 'min-inline-0',
    root: 'relative border min-inline-0 surface',
    tab: `
      shrink-0 px-2.5 text-[0.8125rem] text-muted-foreground transition-colors
      block-7

      hover:text-foreground

      data-selected:bg-foreground/8 data-selected:text-foreground
    `,
  },
})
