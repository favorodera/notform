export type Feature = { lines: Line[], text: string, title: string }

/** A stroke of an illustration, as SVG path data. Uses the text colour when `tone` is omitted. */
type Line = { d: string, isQuiet?: boolean, tone?: 'destructive' | 'info' | 'success' }

/**
 * Features listed on the landing page. The illustrations use a 120 × 40 coordinate space.
 * API names are left out, so this list does not depend on the API.
 */
export const features: Feature[] = [
  {
    lines: [ { d: 'M0 32H66L70 8H120' }, { d: 'M12 26V20M26 26V20M40 26V20M54 26V20', isQuiet: true } ],
    text: 'Quiet while someone types, clear once they leave. You can change when.',
    title: 'Checks at the right time',
  },
  {
    lines: [ { d: 'M0 6H36L62 20', isQuiet: true }, { d: 'M0 34H36L62 20', isQuiet: true }, { d: 'M0 20H120' } ],
    text: 'Zod, Valibot, ArkType, or any other library that follows Standard Schema.',
    title: 'The schema you already have',
  },
  {
    lines: [ { d: 'M0 20H38M82 20H120' }, { d: 'M44 6H76V34H44Z', isQuiet: true } ],
    text: 'No inputs and no styles of its own. Plain HTML or any component library fits in.',
    title: 'Your own components',
  },
  {
    lines: [ { d: 'M0 14H120' }, { d: 'M40 14L56 32H74M74 26V38', tone: 'destructive' } ],
    text: 'Every path and value is typed from the schema. A typo fails in your editor.',
    title: 'Types all the way',
  },
  {
    lines: [ { d: 'M0 8H42L78 32H120' }, { d: 'M0 32H42L78 8H120', isQuiet: true } ],
    text: 'Move a row and its text, its errors and its history go with it.',
    title: 'Lists that change order',
  },
  {
    lines: [ { d: 'M0 8H120', isQuiet: true }, { d: 'M0 32H56' }, { d: 'M60 8V32H120', tone: 'destructive' } ],
    text: 'What your API rejects shows up on the field it belongs to.',
    title: 'Errors from the server',
  },
  {
    lines: [ { d: 'M0 32H14L18 20H100L104 32H120', isQuiet: true }, { d: 'M0 32H40L44 6H72L76 32H120', tone: 'success' } ],
    text: 'When an old answer arrives late, it is dropped. The latest one always wins.',
    title: 'Slow checks',
  },
  {
    lines: [ { d: 'M0 32H20L24 8H84L88 32H120' }, { d: 'M24 32H84', isQuiet: true } ],
    text: 'Back to where the form began, or to the values you just saved.',
    title: 'Starting over',
  },
]
