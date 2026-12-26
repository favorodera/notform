import { tv } from 'tailwind-variants'

/** A list that opens from a button: a menu or a select. */
export const popup = tv({
  slots: {
    content: `
      z-50 border bg-popover p-1 text-sm text-popover-foreground shadow-xl
      shadow-black/20 transition-opacity duration-150 outline-none min-inline-44

      starting:opacity-0
    `,
    item: `
      flex cursor-default items-center gap-2 px-2 outline-none select-none
      block-8

      data-highlighted:bg-foreground/8

      [&_svg]:text-muted-foreground [&_svg]:block-4 [&_svg]:inline-4
    `,
  },
})
