import { describe, expect, it } from 'vitest'
import { withoutRegions } from '@/markdown/hide-regions'

describe('withoutRegions', () => {
  it('removes the names of the parts, and the gap they leave', () => {
    const code = 'const a = 1\n\n// #region part\n\nconst b = 2\n// #endregion part\n<div>\n  <!-- #region text -->\n  <p />\n  <!-- #endregion text -->\n</div>\n'

    expect(withoutRegions(code)).toBe('const a = 1\n\nconst b = 2\n<div>\n  <p />\n</div>\n')
  })
})
